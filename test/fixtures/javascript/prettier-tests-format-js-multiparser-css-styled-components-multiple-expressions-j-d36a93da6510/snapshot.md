## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] name[15,21] .[21,22] name[22,25] `[25,26] template[26,29] ${[29,31] name[31,40] ([40,41] )[41,42] }[42,43] template[43,50] ${[50,52] name[52,57] }[57,58] template[58,98] `[98,99] const[101,106] name[107,114] =[115,116] name[117,123] .[123,124] name[124,127] `[127,128] template[128,131] ${[131,133] name[133,142] ([142,143] )[143,144] }[144,145] template[145,152] ${[152,154] name[154,159] }[159,160] template[160,160] ${[160,162] name[162,168] }[168,169] template[169,209] `[209,210] name[212,218] .[218,219] name[219,222] `[222,223] template[223,223] ${[223,225] name[225,228] }[228,229] template[229,238] `[238,239] name[241,247] .[247,248] name[248,251] `[251,252] template[252,252] ${[252,254] name[254,257] }[257,258] template[258,269] `[269,270] name[272,278] .[278,279] name[279,282] `[282,283] template[283,298] ${[298,300] name[300,301] }[301,302] template[302,306] ${[306,308] name[308,309] }[309,310] template[310,313] `[313,314] end=315
```

## parses: tree

```
Program[0,315] sourceType="module"
  body[0]: VariableDeclaration[0,99] kind="const"
    declarations: VariableDeclarator[6,99]
      id: Identifier[6,12] name="Header"
      init: TaggedTemplateExpression[15,99]
        tag: MemberExpression[15,25]
          object: Identifier[15,21] name="styled"
          property: Identifier[22,25] name="div"
        quasi: TemplateLiteral[25,99]
          quasis[0]: TemplateElement[26,29] value={"raw":"\n  ","cooked":"\n  "}
          quasis[1]: TemplateElement[43,50] value={"raw":"\n  & > ","cooked":"\n  & > "}
          quasis[2]: TemplateElement[58,98] value={"raw":":not(:first-child) {\nmargin-left:5px;\n}\n","cooked":":not(:first-child) {\nmargin-left:5px;\n}\n"} tail
          expressions[0]: CallExpression[31,42]
            callee: Identifier[31,40] name="something"
          expressions[1]: Identifier[52,57] name="Child"
  body[1]: VariableDeclaration[101,210] kind="const"
    declarations: VariableDeclarator[107,210]
      id: Identifier[107,114] name="Header2"
      init: TaggedTemplateExpression[117,210]
        tag: MemberExpression[117,127]
          object: Identifier[117,123] name="styled"
          property: Identifier[124,127] name="div"
        quasi: TemplateLiteral[127,210]
          quasis[0]: TemplateElement[128,131] value={"raw":"\n  ","cooked":"\n  "}
          quasis[1]: TemplateElement[145,152] value={"raw":"\n  & > ","cooked":"\n  & > "}
          quasis[2]: TemplateElement[160,160] value={"raw":"","cooked":""}
          quasis[3]: TemplateElement[169,209] value={"raw":":not(:first-child) {\nmargin-left:5px;\n}\n","cooked":":not(:first-child) {\nmargin-left:5px;\n}\n"} tail
          expressions[0]: CallExpression[133,144]
            callee: Identifier[133,142] name="something"
          expressions[1]: Identifier[154,159] name="Child"
          expressions[2]: Identifier[162,168] name="Child2"
  body[2]: ExpressionStatement[212,239]
    expression: TaggedTemplateExpression[212,239]
      tag: MemberExpression[212,222]
        object: Identifier[212,218] name="styled"
        property: Identifier[219,222] name="div"
      quasi: TemplateLiteral[222,239]
        quasis[0]: TemplateElement[223,223] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[229,238] value={"raw":"-idle { }","cooked":"-idle { }"} tail
        expressions: Identifier[225,228] name="foo"
  body[3]: ExpressionStatement[241,270]
    expression: TaggedTemplateExpression[241,270]
      tag: MemberExpression[241,251]
        object: Identifier[241,247] name="styled"
        property: Identifier[248,251] name="div"
      quasi: TemplateLiteral[251,270]
        quasis[0]: TemplateElement[252,252] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[258,269] value={"raw":"-0-idle { }","cooked":"-0-idle { }"} tail
        expressions: Identifier[254,257] name="foo"
  body[4]: ExpressionStatement[272,314]
    expression: TaggedTemplateExpression[272,314]
      tag: MemberExpression[272,282]
        object: Identifier[272,278] name="styled"
        property: Identifier[279,282] name="div"
      quasi: TemplateLiteral[282,314]
        quasis[0]: TemplateElement[283,298] value={"raw":"\nfont-family: \"","cooked":"\nfont-family: \""}
        quasis[1]: TemplateElement[302,306] value={"raw":"\", \"","cooked":"\", \""}
        quasis[2]: TemplateElement[310,313] value={"raw":"\";\n","cooked":"\";\n"} tail
        expressions[0]: Identifier[300,301] name="a"
        expressions[1]: Identifier[308,309] name="b"
```

## prints {"mode":"beautify"}: code

```
const Header = styled.div`
  ${something()}
  & > ${Child}:not(:first-child) {
margin-left:5px;
}
`;

const Header2 = styled.div`
  ${something()}
  & > ${Child}${Child2}:not(:first-child) {
margin-left:5px;
}
`;

styled.div`${foo}-idle { }`;

styled.div`${foo}-0-idle { }`;

styled.div`
font-family: "${a}", "${b}";
`;
```

## prints {"mode":"minify"}: code

```
const Header=styled.div`
  ${something()}
  & > ${Child}:not(:first-child) {
margin-left:5px;
}
`;const Header2=styled.div`
  ${something()}
  & > ${Child}${Child2}:not(:first-child) {
margin-left:5px;
}
`;styled.div`${foo}-idle { }`;styled.div`${foo}-0-idle { }`;styled.div`
font-family: "${a}", "${b}";
`;
```

## prints {"mode":"copy"}: code

```
const Header = styled.div`
  ${something()}
  & > ${Child}:not(:first-child) {
margin-left:5px;
}
`

const Header2 = styled.div`
  ${something()}
  & > ${Child}${Child2}:not(:first-child) {
margin-left:5px;
}
`

styled.div`${foo}-idle { }`

styled.div`${foo}-0-idle { }`

styled.div`
font-family: "${a}", "${b}";
`

```
