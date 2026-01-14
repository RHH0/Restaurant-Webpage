import { parse } from "yaml"
import Image from "@11ty/eleventy-img";
import { RenderPlugin } from "@11ty/eleventy";
import MarkdownIt from "markdown-it";

export default function(eleventyConfig){
    const md = MarkdownIt({
        html: true,
        linkify: true,
        breaks: true
    })
    eleventyConfig.addPassthroughCopy("assets");
    eleventyConfig.addPassthroughCopy("admin");
    eleventyConfig.addPassthroughCopy("img");
    eleventyConfig.addDataExtension("yml", contents => parse(contents));
    eleventyConfig.addShortcode("image", async function (src, alt, className = "", sizes = "", widths = [300, 600, 900]) {
		src = "." + src; // make path relative to root
        return Image(src, {
			widths,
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
    eleventyConfig.addFilter("md", function(value){
        if(!value) return "";
        return md.render(value);
    })
    eleventyConfig.addPlugin(RenderPlugin);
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