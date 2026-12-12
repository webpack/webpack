## tokenizes: tokens

```
name[0,1] =[2,3] name[4,8] `[8,9] template[9,40] ${[40,42] name[67,68] +/-[69,70] comment[71,73|73,73|71,73]// name[98,99] }[122,123] template[123,178] ${[178,180] name[205,206] +/-[207,208] comment[209,211|211,211|209,211]// name[236,237] }[260,261] template[261,289] `[289,290] end=291
```

## parses: tree

```
Program[0,291] sourceType="module"
  body: ExpressionStatement[0,290]
    expression: AssignmentExpression[0,290] operator="="
      left: Identifier[0,1] name="_"
      right: TaggedTemplateExpression[4,290]
        tag: Identifier[4,8] name="html"
        quasi: TemplateLiteral[8,290]
          quasis[0]: TemplateElement[9,40] value={"raw":"\n  <div>\n                      ","cooked":"\n  <div>\n                      "}
          quasis[1]: TemplateElement[123,178] value={"raw":"\n  </div>\n  <div><div><div><div>\n                      ","cooked":"\n  </div>\n  <div><div><div><div>\n                      "}
          quasis[2]: TemplateElement[261,289] value={"raw":"\n  </div></div></div></div>\n","cooked":"\n  </div></div></div></div>\n"} tail
          expressions[0]: BinaryExpression[67,99] operator="+"
            left: Identifier[67,68] name="a"
            right: Identifier[98,99] name="b"
          expressions[1]: BinaryExpression[205,237] operator="+"
            left: Identifier[205,206] name="a"
            right: Identifier[236,237] name="b"
```

## prints {"mode":"beautify"}: code

```
_ = html`
  <div>
                      ${a + b}
  </div>
  <div><div><div><div>
                      ${a + b}
  </div></div></div></div>
`;
```

## prints {"mode":"minify"}: code

```
_=html`
  <div>
                      ${a+b}
  </div>
  <div><div><div><div>
                      ${a+b}
  </div></div></div></div>
`;
```

## prints {"mode":"copy"}: code

```
_ = html`
  <div>
                      ${
                        a + //
                        b
                      }
  </div>
  <div><div><div><div>
                      ${
                        a + //
                        b
                      }
  </div></div></div></div>
`

```
