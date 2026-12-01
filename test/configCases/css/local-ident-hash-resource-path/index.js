import { button } from "./button.module.css";
import cssText, { button as inlineButton } from "./button.module.css?inline";
import { button as hashLocalRegular } from "./button.module.css?hash-local-regular";
import { button as hashLocal } from "./button.module.css?hash-local";
import * as withQueryAndFragment from "./button.module.css?q#f";
import * as style0 from "./Comp.vue.module.css?vue&type=style&index=0!=!./vue-style-loader.js!./Comp.vue?index=0";
import * as style1 from "./Comp.vue.module.css?vue&type=style&index=1!=!./vue-style-loader.js!./Comp.vue?index=1";
import * as data1 from 'data:text/css,.button{content:"?1"}';
import * as data2 from 'data:text/css,.button{content:"?2"}';
import * as virtualA from "./virtual-loader.js!?virtual-a";
import * as virtualB from "./virtual-loader.js!?virtual-b";

it("should hash resource path without query or fragment while keeping matchResource, scheme URIs, and query-only virtual modules distinct", () => {
	expect(inlineButton).toBe(button);
	expect(cssText).toContain(`.${button}`);

	expect(hashLocal).toBe(hashLocalRegular);
	expect(hashLocal).toMatch(/^button-/);

	expect(withQueryAndFragment.button).toBe("./button.module.css?q#f__button");

	expect(style0.red).toBeTruthy();
	expect(style1.red).toBeTruthy();
	expect(style0.red).not.toBe(style1.red);

	expect(data1.button).toBeTruthy();
	expect(data2.button).toBeTruthy();
	expect(data1.button).not.toBe(data2.button);

	expect(virtualA.button).toBeTruthy();
	expect(virtualB.button).toBeTruthy();
	expect(virtualA.button).not.toBe(virtualB.button);
});
