## tokenizes: tokens

```
const[0,5] name[6,15] =[16,17] comment[18,28|20,26|18,20]/* `[29,30] template[30,30] ${[30,32] name[32,41] ([41,42] num[42,43] )[43,44] }[44,45] template[45,101]="\n  <script>\n    const tpl = html`<div>${innerExpr(1)} " ${[101,103] name[103,112] ([112,113] num[113,114] )[114,115] }[115,116] template[116,137]="</div>`;\n  </script>" `[137,138] ;[138,139] const[141,146] name[147,157] =[158,159] comment[160,170|162,168|160,162]/* `[171,172] template[172,172] ${[172,174] name[174,183] ([183,184] num[184,185] )[185,186] }[186,187] template[187,246]="\n  <script>\n    const tpl = html`\\n<div>${innerExpr(1)} " ${[246,248] name[248,257] ([257,258] num[258,259] )[259,260] }[260,261] template[261,285]="</div>\\n`;\n  </script>" `[285,286] ;[286,287] name[289,295] ([295,296] name[299,303] `[303,304] template[304,358] `[358,359] ,[359,360] name[363,377] )[378,379] ;[379,380] name[382,388] ([388,389] name[392,396] `[396,397] template[397,477] `[477,478] ,[478,479] name[482,496] )[497,498] ;[498,499] name[501,507] ([507,508] name[511,515] `[515,516] template[516,552] `[552,553] ,[553,554] name[557,571] )[572,573] ;[573,574] comment[576,595|578,595|576,578]// name[596,597] =[598,599] comment[600,610|602,608|600,602]/* `[611,612] template[612,636] ${[636,638] name[638,641] }[641,642] template[642,659] ${[659,661] name[661,664] }[664,665] template[665,684] ${[684,686] name[686,689] }[689,690] template[690,701] `[701,702] name[703,704] =[705,706] comment[707,717|709,715|707,709]/* `[718,719] template[719,735] ${[735,737] name[737,740] }[740,741] template[741,750] ${[750,752] name[752,755] }[755,756] template[756,772] ${[772,774] name[774,777] }[777,778] template[778,789] `[789,790] end=791
```

## parses: tree

```
Program[0,791] sourceType="module"
  body[0]: VariableDeclaration[0,139] kind="const"
    declarations: VariableDeclarator[6,138]
      id: Identifier[6,15] name="nestedFun"
      init: TemplateLiteral[29,138]
        quasis[0]: TemplateElement[30,30] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[45,101] value={"raw":"\n  <script>\n    const tpl = html\\`<div>\\${innerExpr(1)} ","cooked":"\n  <script>\n    const tpl = html`<div>${innerExpr(1)} "}
        quasis[2]: TemplateElement[116,137] value={"raw":"</div>\\`;\n  </script>","cooked":"</div>`;\n  </script>"} tail
        expressions[0]: CallExpression[32,44]
          callee: Identifier[32,41] name="outerExpr"
          arguments: Literal[42,43] value=1 raw="1"
        expressions[1]: CallExpression[103,115]
          callee: Identifier[103,112] name="outerExpr"
          arguments: Literal[113,114] value=2 raw="2"
  body[1]: VariableDeclaration[141,287] kind="const"
    declarations: VariableDeclarator[147,286]
      id: Identifier[147,157] name="nestedFun2"
      init: TemplateLiteral[171,286]
        quasis[0]: TemplateElement[172,172] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[187,246] value={"raw":"\n  <script>\n    const tpl = html\\`\\\\n<div>\\${innerExpr(1)} ","cooked":"\n  <script>\n    const tpl = html`\\n<div>${innerExpr(1)} "}
        quasis[2]: TemplateElement[261,285] value={"raw":"</div>\\\\n\\`;\n  </script>","cooked":"</div>\\n`;\n  </script>"} tail
        expressions[0]: CallExpression[174,186]
          callee: Identifier[174,183] name="outerExpr"
          arguments: Literal[184,185] value=1 raw="1"
        expressions[1]: CallExpression[248,260]
          callee: Identifier[248,257] name="outerExpr"
          arguments: Literal[258,259] value=2 raw="2"
  body[2]: ExpressionStatement[289,380]
    expression: CallExpression[289,379]
      callee: Identifier[289,295] name="setFoo"
      arguments[0]: TaggedTemplateExpression[299,359]
        tag: Identifier[299,303] name="html"
        quasi: TemplateLiteral[303,359]
          quasis: TemplateElement[304,358] value={"raw":"<div>one</div>\n    <div>two</div>\n    <div>three</div>","cooked":"<div>one</div>\n    <div>two</div>\n    <div>three</div>"} tail
      arguments[1]: Identifier[363,377] name="secondArgument"
  body[3]: ExpressionStatement[382,499]
    expression: CallExpression[382,498]
      callee: Identifier[382,388] name="setFoo"
      arguments[0]: TaggedTemplateExpression[392,478]
        tag: Identifier[392,396] name="html"
        quasi: TemplateLiteral[396,478]
          quasis: TemplateElement[397,477] value={"raw":"<div>\n      <div>nested</div>\n    </div>\n    <div>two</div>\n    <div>three</div>","cooked":"<div>\n      <div>nested</div>\n    </div>\n    <div>two</div>\n    <div>three</div>"} tail
      arguments[1]: Identifier[482,496] name="secondArgument"
  body[4]: ExpressionStatement[501,574]
    expression: CallExpression[501,573]
      callee: Identifier[501,507] name="setFoo"
      arguments[0]: TaggedTemplateExpression[511,553]
        tag: Identifier[511,515] name="html"
        quasi: TemplateLiteral[515,553]
          quasis: TemplateElement[516,552] value={"raw":"<div>\n    <div>nested</div>\n  </div>","cooked":"<div>\n    <div>nested</div>\n  </div>"} tail
      arguments[1]: Identifier[557,571] name="secondArgument"
  body[5]: ExpressionStatement[596,702]
    expression: AssignmentExpression[596,702] operator="="
      left: Identifier[596,597] name="a"
      right: TemplateLiteral[611,702]
        quasis[0]: TemplateElement[612,636] value={"raw":"<div\n    double-quoted=\"","cooked":"<div\n    double-quoted=\""}
        quasis[1]: TemplateElement[642,659] value={"raw":"\"\nsingle-quoted='","cooked":"\"\nsingle-quoted='"}
        quasis[2]: TemplateElement[665,684] value={"raw":"'\n        unquoted=","cooked":"'\n        unquoted="}
        quasis[3]: TemplateElement[690,701] value={"raw":">   </div>\n","cooked":">   </div>\n"} tail
        expressions[0]: Identifier[638,641] name="foo"
        expressions[1]: Identifier[661,664] name="foo"
        expressions[2]: Identifier[686,689] name="foo"
  body[6]: ExpressionStatement[703,790]
    expression: AssignmentExpression[703,790] operator="="
      left: Identifier[703,704] name="a"
      right: TemplateLiteral[718,790]
        quasis[0]: TemplateElement[719,735] value={"raw":"<div\n    style=\"","cooked":"<div\n    style=\""}
        quasis[1]: TemplateElement[741,750] value={"raw":"\"\nstyle='","cooked":"\"\nstyle='"}
        quasis[2]: TemplateElement[756,772] value={"raw":"'\n        style=","cooked":"'\n        style="}
        quasis[3]: TemplateElement[778,789] value={"raw":">   </div>\n","cooked":">   </div>\n"} tail
        expressions[0]: Identifier[737,740] name="foo"
        expressions[1]: Identifier[752,755] name="foo"
        expressions[2]: Identifier[774,777] name="foo"
```

## prints {"mode":"beautify"}: code

```
const nestedFun =
  `${outerExpr(
    1
  )}\n  <script>\n    const tpl = html\`<div>\${innerExpr(1)} ${outerExpr(
    2
  )}</div>\`;\n  <\/script>`;
const nestedFun2 =
  `${outerExpr(
    1
  )}\n  <script>\n    const tpl = html\`\\n<div>\${innerExpr(1)} ${outerExpr(
    2
  )}</div>\\n\`;\n  <\/script>`;
setFoo(html`<div>one</div>
    <div>two</div>
    <div>three</div>`, secondArgument);
setFoo(html`<div>
      <div>nested</div>
    </div>
    <div>two</div>
    <div>three</div>`, secondArgument);
setFoo(html`<div>
    <div>nested</div>
  </div>`, secondArgument);
a =
  `<div\n    double-quoted="${foo}"\nsingle-quoted='${foo}'\n        unquoted=${foo}>   </div>\n`;
a =
  `<div\n    style="${foo}"\nstyle='${foo}'\n        style=${foo}>   </div>\n`;
```

## prints {"mode":"minify"}: code

```
const nestedFun=`${outerExpr(1)}\n  <script>\n    const tpl = html\`<div>\${innerExpr(1)} ${outerExpr(2)}</div>\`;\n  <\/script>`;const nestedFun2=`${outerExpr(1)}\n  <script>\n    const tpl = html\`\\n<div>\${innerExpr(1)} ${outerExpr(2)}</div>\\n\`;\n  <\/script>`;setFoo(html`<div>one</div>
    <div>two</div>
    <div>three</div>`,secondArgument);setFoo(html`<div>
      <div>nested</div>
    </div>
    <div>two</div>
    <div>three</div>`,secondArgument);setFoo(html`<div>
    <div>nested</div>
  </div>`,secondArgument);a=`<div\n    double-quoted="${foo}"\nsingle-quoted='${foo}'\n        unquoted=${foo}>   </div>\n`;a=`<div\n    style="${foo}"\nstyle='${foo}'\n        style=${foo}>   </div>\n`;
```

## prints {"mode":"copy"}: code

```
const nestedFun = /* HTML */ `${outerExpr(1)}
  <script>
    const tpl = html\`<div>\${innerExpr(1)} ${outerExpr(2)}</div>\`;
  </script>`;

const nestedFun2 = /* HTML */ `${outerExpr(1)}
  <script>
    const tpl = html\`\\n<div>\${innerExpr(1)} ${outerExpr(2)}</div>\\n\`;
  </script>`;

setFoo(
  html`<div>one</div>
    <div>two</div>
    <div>three</div>`,
  secondArgument
);

setFoo(
  html`<div>
      <div>nested</div>
    </div>
    <div>two</div>
    <div>three</div>`,
  secondArgument
);

setFoo(
  html`<div>
    <div>nested</div>
  </div>`,
  secondArgument
);

// Attribute quotes
a = /* HTML */ `<div
    double-quoted="${foo}"
single-quoted='${foo}'
        unquoted=${foo}>   </div>
`
a = /* HTML */ `<div
    style="${foo}"
style='${foo}'
        style=${foo}>   </div>
`

```
