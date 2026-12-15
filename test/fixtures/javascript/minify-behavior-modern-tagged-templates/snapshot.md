## tokenizes: tokens

```
name[0,3] name[4,12] ;[12,13] const[14,19] name[20,26] =[27,28] [[29,30] ][30,31] ;[31,32] const[33,38] name[39,45] =[46,47] {[48,49] name[51,56] :[56,57] num[58,59] ,[59,60] name[62,65] ([65,66] name[66,73] ,[73,74] name[75,80] )[80,81] {[82,83] name[86,92] .[92,93] name[93,97] ([97,98] this[98,102] ==/!=/===/!==[103,106] name[107,113] ,[113,114] name[115,121] .[121,122] name[122,130] ([130,131] name[131,138] )[138,139] ,[139,140] name[141,147] .[147,148] name[148,156] ([156,157] name[157,164] .[164,165] name[165,168] )[168,169] )[169,170] ;[170,171] name[174,180] .[180,181] name[181,185] ([185,186] name[186,193] [[193,194] num[194,195] ][195,196] ,[196,197] name[198,205] .[205,206] name[206,209] [[209,210] num[210,211] ][211,212] ,[212,213] name[214,219] )[219,220] ;[220,221] const[224,229] name[230,234] =[235,236] name[237,244] ==/!=/===/!==[245,248] name[249,257] ;[257,258] name[261,269] =[270,271] name[272,279] ;[279,280] return[283,289] name[290,294] ;[294,295] }[297,298] }[299,300] ;[300,301] function[302,310] name[311,315] ([315,316] name[316,321] )[321,322] {[323,324] return[325,331] name[332,338] .[338,339] name[339,342] `[342,343] template[343,346]="a\n" ${[346,348] name[348,353] }[353,354] template[354,355] `[355,356] ;[356,357] }[358,359] name[360,367] .[367,368] name[368,371] ([371,372] name[372,376] ([376,377] num[377,378] )[378,379] ,[379,380] name[381,385] ([385,386] num[386,387] )[387,388] )[388,389] ;[389,390] function[391,399] name[400,407] ([407,408] name[408,415] )[415,416] {[417,418] name[419,426] .[426,427] name[427,430] ([430,431] name[431,438] [[438,439] num[439,440] ][440,441] ==/!=/===/!==[442,445] name[446,455] ,[455,456] name[457,464] .[464,465] name[465,468] [[468,469] num[469,470] ][470,471] )[471,472] ;[472,473] }[474,475] name[476,483] `[483,484] invalidTemplate[484,492] `[492,493] ;[493,494] name[495,502] .[502,503] name[503,506] ([506,507] name[507,513] .[513,514] name[514,518] ([518,519] string[519,522|520,521]="|" )[522,523] )[523,524] ;[524,525] end=526
```

## parses: tree

```
Program[0,526] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="let"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,12] name="previous"
  body[1]: VariableDeclaration[14,32] kind="const"
    declarations: VariableDeclarator[20,31]
      id: Identifier[20,26] name="events"
      init: ArrayExpression[29,31]
  body[2]: VariableDeclaration[33,301] kind="const"
    declarations: VariableDeclarator[39,300]
      id: Identifier[39,45] name="holder"
      init: ObjectExpression[48,300]
        properties[0]: Property[51,59] kind="init"
          key: Identifier[51,56] name="value"
          value: Literal[58,59] value=4 raw="4"
        properties[1]: Property[62,298] method kind="init"
          key: Identifier[62,65] name="tag"
          value: FunctionExpression[65,298]
            params[0]: Identifier[66,73] name="strings"
            params[1]: Identifier[75,80] name="value"
            body: BlockStatement[82,298]
              body[0]: ExpressionStatement[86,171]
                expression: CallExpression[86,170]
                  callee: MemberExpression[86,97]
                    object: Identifier[86,92] name="events"
                    property: Identifier[93,97] name="push"
                  arguments[0]: BinaryExpression[98,113] operator="==="
                    left: ThisExpression[98,102]
                    right: Identifier[107,113] name="holder"
                  arguments[1]: CallExpression[115,139]
                    callee: MemberExpression[115,130]
                      object: Identifier[115,121] name="Object"
                      property: Identifier[122,130] name="isFrozen"
                    arguments: Identifier[131,138] name="strings"
                  arguments[2]: CallExpression[141,169]
                    callee: MemberExpression[141,156]
                      object: Identifier[141,147] name="Object"
                      property: Identifier[148,156] name="isFrozen"
                    arguments: MemberExpression[157,168]
                      object: Identifier[157,164] name="strings"
                      property: Identifier[165,168] name="raw"
              body[1]: ExpressionStatement[174,221]
                expression: CallExpression[174,220]
                  callee: MemberExpression[174,185]
                    object: Identifier[174,180] name="events"
                    property: Identifier[181,185] name="push"
                  arguments[0]: MemberExpression[186,196] computed
                    object: Identifier[186,193] name="strings"
                    property: Literal[194,195] value=0 raw="0"
                  arguments[1]: MemberExpression[198,212] computed
                    object: MemberExpression[198,209]
                      object: Identifier[198,205] name="strings"
                      property: Identifier[206,209] name="raw"
                    property: Literal[210,211] value=0 raw="0"
                  arguments[2]: Identifier[214,219] name="value"
              body[2]: VariableDeclaration[224,258] kind="const"
                declarations: VariableDeclarator[230,257]
                  id: Identifier[230,234] name="same"
                  init: BinaryExpression[237,257] operator="==="
                    left: Identifier[237,244] name="strings"
                    right: Identifier[249,257] name="previous"
              body[3]: ExpressionStatement[261,280]
                expression: AssignmentExpression[261,279] operator="="
                  left: Identifier[261,269] name="previous"
                  right: Identifier[272,279] name="strings"
              body[4]: ReturnStatement[283,295]
                argument: Identifier[290,294] name="same"
  body[3]: FunctionDeclaration[302,359]
    id: Identifier[311,315] name="site"
    params: Identifier[316,321] name="value"
    body: BlockStatement[323,359]
      body: ReturnStatement[325,357]
        argument: TaggedTemplateExpression[332,356]
          tag: MemberExpression[332,342]
            object: Identifier[332,338] name="holder"
            property: Identifier[339,342] name="tag"
          quasi: TemplateLiteral[342,356]
            quasis[0]: TemplateElement[343,346] value={"raw":"a\\n","cooked":"a\n"}
            quasis[1]: TemplateElement[354,355] value={"raw":"b","cooked":"b"} tail
            expressions: Identifier[348,353] name="value"
  body[4]: ExpressionStatement[360,390]
    expression: CallExpression[360,389]
      callee: MemberExpression[360,371]
        object: Identifier[360,367] name="console"
        property: Identifier[368,371] name="log"
      arguments[0]: CallExpression[372,379]
        callee: Identifier[372,376] name="site"
        arguments: Literal[377,378] value=1 raw="1"
      arguments[1]: CallExpression[381,388]
        callee: Identifier[381,385] name="site"
        arguments: Literal[386,387] value=2 raw="2"
  body[5]: FunctionDeclaration[391,475]
    id: Identifier[400,407] name="invalid"
    params: Identifier[408,415] name="strings"
    body: BlockStatement[417,475]
      body: ExpressionStatement[419,473]
        expression: CallExpression[419,472]
          callee: MemberExpression[419,430]
            object: Identifier[419,426] name="console"
            property: Identifier[427,430] name="log"
          arguments[0]: BinaryExpression[431,455] operator="==="
            left: MemberExpression[431,441] computed
              object: Identifier[431,438] name="strings"
              property: Literal[439,440] value=0 raw="0"
            right: Identifier[446,455] name="undefined"
          arguments[1]: MemberExpression[457,471] computed
            object: MemberExpression[457,468]
              object: Identifier[457,464] name="strings"
              property: Identifier[465,468] name="raw"
            property: Literal[469,470] value=0 raw="0"
  body[6]: ExpressionStatement[476,494]
    expression: TaggedTemplateExpression[476,493]
      tag: Identifier[476,483] name="invalid"
      quasi: TemplateLiteral[483,493]
        quasis: TemplateElement[484,492] value={"raw":"\\unicode","cooked":null} tail
  body[7]: ExpressionStatement[495,525]
    expression: CallExpression[495,524]
      callee: MemberExpression[495,506]
        object: Identifier[495,502] name="console"
        property: Identifier[503,506] name="log"
      arguments: CallExpression[507,523]
        callee: MemberExpression[507,518]
          object: Identifier[507,513] name="events"
          property: Identifier[514,518] name="join"
        arguments: Literal[519,522] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
let previous;
const events = [];
const holder =
  {
    value: 4,
    tag(strings, value) {
      events.push(
        this === holder,
        Object.isFrozen(strings),
        Object.isFrozen(strings.raw)
      );
      events.push(strings[0], strings.raw[0], value);
      const same = strings === previous;
      previous = strings;
      return same;
    }
  };
function site(value) {
  return holder.tag`a\n${value}b`;
}
console.log(site(1), site(2));
function invalid(strings) {
  console.log(strings[0] === undefined, strings.raw[0]);
}
invalid`\unicode`;
console.log(events.join("|"));
```

## prints {"mode":"minify"}: code

```
let previous;const events=[];const holder={value:4,tag(strings,value){events.push(this===holder,Object.isFrozen(strings),Object.isFrozen(strings.raw));events.push(strings[0],strings.raw[0],value);const same=strings===previous;previous=strings;return same}};function site(value){return holder.tag`a\n${value}b`}console.log(site(1),site(2));function invalid(strings){console.log(strings[0]===undefined,strings.raw[0])}invalid`\unicode`;console.log(events.join("|"));
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
let previous;const events=[];const holder={value:4,tag(strings,value){events.push(this===holder,Object.isFrozen(strings),Object.isFrozen(strings.raw));events.push(strings[0],strings.raw[0],value);const same=strings===previous;previous=strings;return same}};function site(value){return holder.tag`a\n${value}b`}console.log(site(1),site(2));function invalid(strings){console.log(strings[0]===undefined,strings.raw[0])}invalid`\unicode`;console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
let previous;const events=[],holder={value:4,tag(strings,value){events.push(this===holder,Object.isFrozen(strings),Object.isFrozen(strings.raw)),events.push(strings[0],strings.raw[0],value);let same=strings===previous;return previous=strings,same}};function site(value){return holder.tag`a\n${value}b`}console.log(site(1),site(2));function invalid(strings){console.log(strings[0]===void 0,strings.raw[0])}invalid`\unicode`,console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
let s,e=[],n={value:4,tag(t,i){e.push(this===n,Object.isFrozen(t),Object.isFrozen(t.raw)),e.push(t[0],t.raw[0],i);let r=t===s;return s=t,r}};function t(s){return n.tag`a\n${s}b`}console.log(t(1),t(2)),function(s){console.log(s[0]===void 0,s.raw[0])}`\unicode`,console.log(e.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
let previous;const events=[],holder={value:4,tag(strings,value){events.push(this===holder,Object.isFrozen(strings),Object.isFrozen(strings.raw)),events.push(strings[0],strings.raw[0],value);let same=strings===previous;return previous=strings,same}};function site(value){return holder.tag`a\n${value}b`}console.log(site(1),site(2));function invalid(strings){console.log(strings[0]===void 0,strings.raw[0])}invalid`\unicode`,console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
let previous
const events=[],holder={value:4,tag(e,n){events.push(this===holder,Object.isFrozen(e),Object.isFrozen(e.raw))
events.push(e[0],e.raw[0],n)
let o=e===previous
previous=e
return o}}
function site(e){return holder.tag`a\n${e}b`}console.log(site(1),site(2))
function invalid(e){console.log(e[0]===void 0,e.raw[0])}invalid`\unicode`
console.log(events.join("|"))

```

## prints {"mode":"copy"}: code

```
let previous;
const events = [];
const holder = {
	value: 4,
	tag(strings, value) {
		events.push(this === holder, Object.isFrozen(strings), Object.isFrozen(strings.raw));
		events.push(strings[0], strings.raw[0], value);
		const same = strings === previous;
		previous = strings;
		return same;
	}
};
function site(value) { return holder.tag`a\n${value}b`; }
console.log(site(1), site(2));
function invalid(strings) { console.log(strings[0] === undefined, strings.raw[0]); }
invalid`\unicode`;
console.log(events.join("|"));

```
