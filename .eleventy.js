import { parse } from "yaml"
import Image from "@11ty/eleventy-img";
import { RenderPlugin } from "@11ty/eleventy";
import MarkdownIt from "markdown-it";
import path from "path";

export default function(eleventyConfig){
    const md = MarkdownIt({
        html: true,
        linkify: true,
        breaks: true
    })
    eleventyConfig.addPassthroughCopy("assets");
    eleventyConfig.addPassthroughCopy("admin");    
    eleventyConfig.addDataExtension("yml", contents => parse(contents));
    eleventyConfig.addAsyncShortcode("image", async function (src, alt, className = "", sizes = "", widths = [300, 600, 900]) {
		const __dirname = import.meta.dirname;
        src = path.join(__dirname, src);
        return await Image(src, {
			widths,
            outputDir: "./_site/img/", 
            urlPath: "/img/",
			formats: ["avif", "webp", "jpeg"],
			returnType: "html",    // new in v6.0
			htmlOptions: {         // new in v6.0
				imgAttributes: {
					alt,               // required, though "" works fine
					sizes,             // required with more than one width, optional if single width output
                    class: className,  // optional
					loading: "lazy",   // optional
					decoding: "async", // optional
				}
			}
		});
    
	});
    eleventyConfig.addAsyncShortcode("background", async function(src, selector){
        const __dirname = import.meta.dirname;
        src = path.join(__dirname, src);
        let options = {
            widths: [600, 1200, 1800],
            formats: ["jpeg"],
            outputDir: "./_site/img/", 
            urlPath: "/img/"
        }
        let metadata = Image.statsSync(src, options);
        await Image(src, options);
        let result = `${selector} {background-image: url(${metadata.jpeg[0].url})}
        @media (min-width: 500px){${selector} {background-image: url(${metadata.jpeg[1].url})}}
        @media (min-width: 1000px){${selector} {background-image: url(${metadata.jpeg[2].url})}}        
        `;
        return result;
    });

    eleventyConfig.addShortcode("year", function(){
        return `${new Date().getFullYear()}`;
    });
    eleventyConfig.addFilter("md", function(value){
        if(!value) return "";
        return md.render(value);
    });
    eleventyConfig.addPlugin(RenderPlugin);
    eleventyConfig.addPassthroughCopy("img");
    return {
        dir: {
        input: "src",
        includes: "_includes",
        data: "_data",
        output: "_site"
        },
        htmlTemplateEngine: "njk",
        markdownTemplateEngine: "njk"
    };    
};