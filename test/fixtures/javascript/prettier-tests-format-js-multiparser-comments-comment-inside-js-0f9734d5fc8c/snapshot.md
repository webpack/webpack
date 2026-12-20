## tokenizes: tokens

```
comment[0,8|2,8|0,2]// name[9,13] `[13,14] template[14,27] ${[27,29] this[29,33] .[33,34] name[34,37] &&[38,40] this[41,45] .[45,46] name[46,49] .[49,50] name[50,56] comment[61,114|63,112|61,63]/* }[114,115] template[115,125] `[125,126] ;[126,127] name[129,133] `[133,134] template[134,134] ${[134,136] name[143,146] comment[149,162|151,160|149,151]/* }[163,164] template[164,164] `[164,165] ;[165,166] name[167,171] `[171,172] template[172,173] ${[173,175] name[182,185] comment[188,201|190,199|188,190]/* }[202,203] template[203,204] `[204,205] ;[205,206] name[209,216] `[216,217] template[217,217] ${[217,219] name[226,229] comment[232,245|234,243|232,234]/* }[246,247] template[247,247] `[247,248] ;[248,249] name[250,257] `[257,258] template[258,259] ${[259,261] name[268,271] comment[274,287|276,285|274,276]/* }[288,289] template[289,290] `[290,291] ;[291,292] name[295,298] `[298,299] template[299,299] ${[299,301] name[308,311] comment[314,327|316,325|314,316]/* }[328,329] template[329,329] `[329,330] ;[330,331] name[332,335] `[335,336] template[336,337] ${[337,339] name[346,349] comment[352,365|354,363|352,354]/* }[366,367] template[367,368] `[368,369] ;[369,370] name[372,380] `[380,381] template[381,381] ${[381,383] name[390,393] comment[396,409|398,407|396,398]/* }[410,411] template[411,411] `[411,412] ;[412,413] name[414,422] `[422,423] template[423,424] ${[424,426] name[433,436] comment[439,452|441,450|439,441]/* }[453,454] template[454,455] `[455,456] ;[456,457] comment[459,531|461,531|459,461]// name[532,537] =[538,539] name[540,544] `[544,545] template[545,558] ${[558,560] name[560,561] ([561,562] name[562,565] ,[565,566] comment[567,572|569,572|567,569]// name[581,584] )[591,592] }[592,593] template[593,600] `[600,601] ;[601,602] end=603
```

## parses: tree

```
Program[0,603] sourceType="module"
  body[0]: ExpressionStatement[9,127]
    expression: TaggedTemplateExpression[9,126]
      tag: Identifier[9,13] name="html"
      quasi: TemplateLiteral[13,126]
        quasis[0]: TemplateElement[14,27] value={"raw":"\n  <div>\n    ","cooked":"\n  <div>\n    "}
        quasis[1]: TemplateElement[115,125] value={"raw":"\n  </div>\n","cooked":"\n  </div>\n"} tail
        expressions: LogicalExpression[29,56] operator="&&"
          left: MemberExpression[29,37]
            object: ThisExpression[29,33]
            property: Identifier[34,37] name="set"
          right: MemberExpression[41,56]
            object: MemberExpression[41,49]
              object: ThisExpression[41,45]
              property: Identifier[46,49] name="set"
            property: Identifier[50,56] name="artist"
  body[1]: ExpressionStatement[129,166]
    expression: TaggedTemplateExpression[129,165]
      tag: Identifier[129,133] name="html"
      quasi: TemplateLiteral[133,165]
        quasis[0]: TemplateElement[134,134] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[164,164] value={"raw":"","cooked":""} tail
        expressions: Identifier[143,146] name="foo"
  body[2]: ExpressionStatement[167,206]
    expression: TaggedTemplateExpression[167,205]
      tag: Identifier[167,171] name="html"
      quasi: TemplateLiteral[171,205]
        quasis[0]: TemplateElement[172,173] value={"raw":"\n","cooked":"\n"}
        quasis[1]: TemplateElement[203,204] value={"raw":"\n","cooked":"\n"} tail
        expressions: Identifier[182,185] name="foo"
  body[3]: ExpressionStatement[209,249]
    expression: TaggedTemplateExpression[209,248]
      tag: Identifier[209,216] name="graphql"
      quasi: TemplateLiteral[216,248]
        quasis[0]: TemplateElement[217,217] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[247,247] value={"raw":"","cooked":""} tail
        expressions: Identifier[226,229] name="foo"
  body[4]: ExpressionStatement[250,292]
    expression: TaggedTemplateExpression[250,291]
      tag: Identifier[250,257] name="graphql"
      quasi: TemplateLiteral[257,291]
        quasis[0]: TemplateElement[258,259] value={"raw":"\n","cooked":"\n"}
        quasis[1]: TemplateElement[289,290] value={"raw":"\n","cooked":"\n"} tail
        expressions: Identifier[268,271] name="foo"
  body[5]: ExpressionStatement[295,331]
    expression: TaggedTemplateExpression[295,330]
      tag: Identifier[295,298] name="css"
      quasi: TemplateLiteral[298,330]
        quasis[0]: TemplateElement[299,299] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[329,329] value={"raw":"","cooked":""} tail
        expressions: Identifier[308,311] name="foo"
  body[6]: ExpressionStatement[332,370]
    expression: TaggedTemplateExpression[332,369]
      tag: Identifier[332,335] name="css"
      quasi: TemplateLiteral[335,369]
        quasis[0]: TemplateElement[336,337] value={"raw":"\n","cooked":"\n"}
        quasis[1]: TemplateElement[367,368] value={"raw":"\n","cooked":"\n"} tail
        expressions: Identifier[346,349] name="foo"
  body[7]: ExpressionStatement[372,413]
    expression: TaggedTemplateExpression[372,412]
      tag: Identifier[372,380] name="markdown"
      quasi: TemplateLiteral[380,412]
        quasis[0]: TemplateElement[381,381] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[411,411] value={"raw":"","cooked":""} tail
        expressions: Identifier[390,393] name="foo"
  body[8]: ExpressionStatement[414,457]
    expression: TaggedTemplateExpression[414,456]
      tag: Identifier[414,422] name="markdown"
      quasi: TemplateLiteral[422,456]
        quasis[0]: TemplateElement[423,424] value={"raw":"\n","cooked":"\n"}
        quasis[1]: TemplateElement[454,455] value={"raw":"\n","cooked":"\n"} tail
        expressions: Identifier[433,436] name="foo"
  body[9]: ExpressionStatement[532,602]
    expression: AssignmentExpression[532,601] operator="="
      left: Identifier[532,537] name="expr1"
      right: TaggedTemplateExpression[540,601]
        tag: Identifier[540,544] name="html"
        quasi: TemplateLiteral[544,601]
          quasis[0]: TemplateElement[545,558] value={"raw":"\n  <div>\n    ","cooked":"\n  <div>\n    "}
          quasis[1]: TemplateElement[593,600] value={"raw":"</div>\n","cooked":"</div>\n"} tail
          expressions: CallExpression[560,592]
            callee: Identifier[560,561] name="x"
            arguments[0]: Identifier[562,565] name="foo"
            arguments[1]: Identifier[581,584] name="bar"
```

## prints {"mode":"beautify"}: code

```
html`
  <div>
    ${this.set && this.set.artist}
  </div>
`;

html`${foo}`;
html`
${foo}
`;

graphql`${foo}`;
graphql`
${foo}
`;

css`${foo}`;
css`
${foo}
`;

markdown`${foo}`;
markdown`
${foo}
`;
expr1 = html`
  <div>
    ${x(foo, bar)}</div>
`;
```

## prints {"mode":"minify"}: code

```
html`
  <div>
    ${this.set&&this.set.artist}
  </div>
`;html`${foo}`;html`
${foo}
`;graphql`${foo}`;graphql`
${foo}
`;css`${foo}`;css`
${foo}
`;markdown`${foo}`;markdown`
${foo}
`;expr1=html`
  <div>
    ${x(foo,bar)}</div>
`;
```

## prints {"mode":"copy"}: code

```
// #9274
html`
  <div>
    ${this.set && this.set.artist
    /* avoid console errors if `this.set` is undefined */}
  </div>
`;

html`${
      foo
  /* comment */
}`;
html`
${
      foo
  /* comment */
}
`;


graphql`${
      foo
  /* comment */
}`;
graphql`
${
      foo
  /* comment */
}
`;


css`${
      foo
  /* comment */
}`;
css`
${
      foo
  /* comment */
}
`;

markdown`${
      foo
  /* comment */
}`;
markdown`
${
      foo
  /* comment */
}
`;

// https://github.com/prettier/prettier/pull/9278#issuecomment-700589195
expr1 = html`
  <div>
    ${x(foo, // fg
        bar
      )}</div>
`;

```
