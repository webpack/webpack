## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,14] `[14,15] template[15,27] ${[27,29] name[29,34] .[34,35] name[35,38] ([38,39] ([46,47] name[47,52] )[52,53] =>[54,56] name[57,61] `[61,62] template[62,86] ${[86,88] name[88,93] .[93,94] name[94,102] ?[115,116] name[117,121] `[121,122] template[122,162] ${[162,164] name[164,169] .[169,170] name[170,178] .[178,179] name[179,182] ([182,183] ([204,205] name[205,210] )[210,211] =>[212,214] name[215,219] `[219,220] template[220,224] ${[224,226] name[226,231] .[231,232] name[232,237] }[237,238] template[238,243] `[243,244] ,[244,245] )[264,265] }[265,266] template[266,303] `[303,304] :[317,318] name[319,324] .[324,325] name[325,330] }[330,331] template[331,352] `[352,353] ,[353,354] )[359,360] }[360,361] template[361,370] `[370,371] ;[371,372] export[374,380] function[381,389] name[390,393] ([393,394] )[394,395] {[396,397] return[400,406] name[407,411] `[411,412] template[412,442] ${[442,444] name[444,448] .[448,449] name[449,458] ([458,459] {[459,460] name[479,480] :[480,481] num[482,483] ,[483,484] name[503,504] :[504,505] num[506,507] ,[507,508] }[525,526] )[526,527] }[527,528] template[528,548] `[548,549] ;[549,550] }[551,552] const[554,559] name[560,561] =[562,563] name[564,568] `[568,569] template[569,580] ${[580,582] {[582,583] name[598,599] :[599,600] name[601,602] ,[602,603] }[614,615] }[615,616] template[616,617] `[617,618] ;[618,619] end=620
```

## parses: tree

```
Program[0,620] sourceType="module"
  body[0]: VariableDeclaration[0,372] kind="const"
    declarations: VariableDeclarator[6,371]
      id: Identifier[6,7] name="t"
      init: TaggedTemplateExpression[10,371]
        tag: Identifier[10,14] name="html"
        quasi: TemplateLiteral[14,371]
          quasis[0]: TemplateElement[15,27] value={"raw":"\n  <ol>\n    ","cooked":"\n  <ol>\n    "}
          quasis[1]: TemplateElement[361,370] value={"raw":"\n  </ol>\n","cooked":"\n  </ol>\n"} tail
          expressions: CallExpression[29,360]
            callee: MemberExpression[29,38]
              object: Identifier[29,34] name="items"
              property: Identifier[35,38] name="map"
            arguments: ArrowFunctionExpression[46,353] expression
              params: Identifier[47,52] name="entry"
              body: TaggedTemplateExpression[57,353]
                tag: Identifier[57,61] name="html"
                quasi: TemplateLiteral[61,353]
                  quasis[0]: TemplateElement[62,86] value={"raw":"\n        <li>\n          ","cooked":"\n        <li>\n          "}
                  quasis[1]: TemplateElement[331,352] value={"raw":"\n        </li>\n      ","cooked":"\n        </li>\n      "} tail
                  expressions: ConditionalExpression[88,330]
                    test: MemberExpression[88,102]
                      object: Identifier[88,93] name="entry"
                      property: Identifier[94,102] name="children"
                    consequent: TaggedTemplateExpression[117,304]
                      tag: Identifier[117,121] name="html"
                      quasi: TemplateLiteral[121,304]
                        quasis[0]: TemplateElement[122,162] value={"raw":"\n                <ol>\n                  ","cooked":"\n                <ol>\n                  "}
                        quasis[1]: TemplateElement[266,303] value={"raw":"\n                </ol>\n              ","cooked":"\n                </ol>\n              "} tail
                        expressions: CallExpression[164,265]
                          callee: MemberExpression[164,182]
                            object: MemberExpression[164,178]
                              object: Identifier[164,169] name="entry"
                              property: Identifier[170,178] name="children"
                            property: Identifier[179,182] name="map"
                          arguments: ArrowFunctionExpression[204,244] expression
                            params: Identifier[205,210] name="child"
                            body: TaggedTemplateExpression[215,244]
                              tag: Identifier[215,219] name="html"
                              quasi: TemplateLiteral[219,244]
                                quasis[0]: TemplateElement[220,224] value={"raw":"<li>","cooked":"<li>"}
                                quasis[1]: TemplateElement[238,243] value={"raw":"</li>","cooked":"</li>"} tail
                                expressions: MemberExpression[226,237]
                                  object: Identifier[226,231] name="child"
                                  property: Identifier[232,237] name="title"
                    alternate: MemberExpression[319,330]
                      object: Identifier[319,324] name="entry"
                      property: Identifier[325,330] name="title"
  body[1]: ExportNamedDeclaration[374,552]
    declaration: FunctionDeclaration[381,552]
      id: Identifier[390,393] name="foo"
      body: BlockStatement[396,552]
        body: ReturnStatement[400,550]
          argument: TaggedTemplateExpression[407,549]
            tag: Identifier[407,411] name="html"
            quasi: TemplateLiteral[411,549]
              quasis[0]: TemplateElement[412,442] value={"raw":"\n    <div>\n              <pre>","cooked":"\n    <div>\n              <pre>"}
              quasis[1]: TemplateElement[528,548] value={"raw":"</pre>\n    </div>\n  ","cooked":"</pre>\n    </div>\n  "} tail
              expressions: CallExpression[444,527]
                callee: MemberExpression[444,458]
                  object: Identifier[444,448] name="JSON"
                  property: Identifier[449,458] name="stringify"
                arguments: ObjectExpression[459,526]
                  properties[0]: Property[479,483] kind="init"
                    key: Identifier[479,480] name="a"
                    value: Literal[482,483] value=1 raw="1"
                  properties[1]: Property[503,507] kind="init"
                    key: Identifier[503,504] name="b"
                    value: Literal[506,507] value=2 raw="2"
  body[2]: VariableDeclaration[554,619] kind="const"
    declarations: VariableDeclarator[560,618]
      id: Identifier[560,561] name="a"
      init: TaggedTemplateExpression[564,618]
        tag: Identifier[564,568] name="html"
        quasi: TemplateLiteral[568,618]
          quasis[0]: TemplateElement[569,580] value={"raw":"\n          ","cooked":"\n          "}
          quasis[1]: TemplateElement[616,617] value={"raw":"\n","cooked":"\n"} tail
          expressions: ObjectExpression[582,615]
            properties: Property[598,602] kind="init"
              key: Identifier[598,599] name="c"
              value: Identifier[601,602] name="y"
```

## prints {"mode":"beautify"}: code

```
const t = html`
  <ol>
    ${items.map((entry) => html`
        <li>
          ${entry.children ? html`
                <ol>
                  ${entry.children.map((child) => html`<li>${child.title}</li>`)}
                </ol>
              ` : entry.title}
        </li>
      `)}
  </ol>
`;

export function foo() {
  return html`
    <div>
              <pre>${JSON.stringify({
    a: 1, b: 2
  })}</pre>
    </div>
  `;
}

const a = html`
          ${{
    c: y
  }}
`;
```

## prints {"mode":"minify"}: code

```
const t=html`
  <ol>
    ${items.map(entry=>html`
        <li>
          ${entry.children?html`
                <ol>
                  ${entry.children.map(child=>html`<li>${child.title}</li>`)}
                </ol>
              `:entry.title}
        </li>
      `)}
  </ol>
`;export function foo(){return html`
    <div>
              <pre>${JSON.stringify({a:1,b:2})}</pre>
    </div>
  `}const a=html`
          ${{c:y}}
`;
```

## prints {"mode":"copy"}: code

```
const t = html`
  <ol>
    ${items.map(
      (entry) => html`
        <li>
          ${entry.children
            ? html`
                <ol>
                  ${entry.children.map(
                    (child) => html`<li>${child.title}</li>`,
                  )}
                </ol>
              `
            : entry.title}
        </li>
      `,
    )}
  </ol>
`;

export function foo() {
  return html`
    <div>
              <pre>${JSON.stringify({
                  a: 1,
                  b: 2,
                })}</pre>
    </div>
  `;
}

const a = html`
          ${{
              c: y,
          }}
`;

```
