## tokenizes: tokens

```
export[0,6] const[7,12] name[13,16] =[17,18] name[19,22] `[22,23] template[23,31] ${[31,33] name[33,36] }[36,37] template[37,68] ${[68,70] name[70,73] }[73,74] template[74,108] `[108,109] ;[109,110] export[112,118] const[119,124] name[125,129] =[130,131] name[132,135] `[135,136] template[136,139] ${[139,141] name[141,144] }[144,145] template[145,154] ${[154,156] name[156,159] }[159,160] template[160,185] `[185,186] ;[186,187] export[189,195] const[196,201] name[202,208] =[209,210] name[211,214] `[214,215] template[215,223] ${[223,225] name[225,228] }[228,229] template[229,230] ${[230,232] name[232,235] }[235,236] template[236,256] `[256,257] ;[257,258] end=259
```

## parses: tree

```
Program[0,259] sourceType="module"
  body[0]: ExportNamedDeclaration[0,110]
    declaration: VariableDeclaration[7,110] kind="const"
      declarations: VariableDeclarator[13,109]
        id: Identifier[13,16] name="foo"
        init: TaggedTemplateExpression[19,109]
          tag: Identifier[19,22] name="css"
          quasi: TemplateLiteral[22,109]
            quasis[0]: TemplateElement[23,31] value={"raw":"\n&.foo .","cooked":"\n&.foo ."}
            quasis[1]: TemplateElement[37,68] value={"raw":"::before,&.foo[value=\"hello\"] .","cooked":"::before,&.foo[value=\"hello\"] ."}
            quasis[2]: TemplateElement[74,108] value={"raw":"::before {\n\tposition: absolute;\n}\n","cooked":"::before {\n\tposition: absolute;\n}\n"} tail
            expressions[0]: Identifier[33,36] name="bar"
            expressions[1]: Identifier[70,73] name="bar"
  body[1]: ExportNamedDeclaration[112,187]
    declaration: VariableDeclaration[119,187] kind="const"
      declarations: VariableDeclarator[125,186]
        id: Identifier[125,129] name="foo2"
        init: TaggedTemplateExpression[132,186]
          tag: Identifier[132,135] name="css"
          quasi: TemplateLiteral[135,186]
            quasis[0]: TemplateElement[136,139] value={"raw":"\na.","cooked":"\na."}
            quasis[1]: TemplateElement[145,154] value={"raw":":focus,a.","cooked":":focus,a."}
            quasis[2]: TemplateElement[160,185] value={"raw":":hover {\n  color: red;\n}\n","cooked":":hover {\n  color: red;\n}\n"} tail
            expressions[0]: Identifier[141,144] name="bar"
            expressions[1]: Identifier[156,159] name="bar"
  body[2]: ExportNamedDeclaration[189,258]
    declaration: VariableDeclaration[196,258] kind="const"
      declarations: VariableDeclarator[202,257]
        id: Identifier[202,208] name="global"
        init: TaggedTemplateExpression[211,257]
          tag: Identifier[211,214] name="css"
          quasi: TemplateLiteral[214,257]
            quasis[0]: TemplateElement[215,223] value={"raw":"\nbutton.","cooked":"\nbutton."}
            quasis[1]: TemplateElement[229,230] value={"raw":".","cooked":"."}
            quasis[2]: TemplateElement[236,256] value={"raw":" {\n  color: #fff;\n}\n","cooked":" {\n  color: #fff;\n}\n"} tail
            expressions[0]: Identifier[225,228] name="foo"
            expressions[1]: Identifier[232,235] name="bar"
```

## prints {"mode":"beautify"}: code

```
export const foo = css`
&.foo .${bar}::before,&.foo[value="hello"] .${bar}::before {
	position: absolute;
}
`;

export const foo2 = css`
a.${bar}:focus,a.${bar}:hover {
  color: red;
}
`;

export const global = css`
button.${foo}.${bar} {
  color: #fff;
}
`;
```

## prints {"mode":"minify"}: code

```
export const foo=css`
&.foo .${bar}::before,&.foo[value="hello"] .${bar}::before {
	position: absolute;
}
`;export const foo2=css`
a.${bar}:focus,a.${bar}:hover {
  color: red;
}
`;export const global=css`
button.${foo}.${bar} {
  color: #fff;
}
`;
```

## prints {"mode":"copy"}: code

```
export const foo = css`
&.foo .${bar}::before,&.foo[value="hello"] .${bar}::before {
	position: absolute;
}
`;

export const foo2 = css`
a.${bar}:focus,a.${bar}:hover {
  color: red;
}
`;

export const global = css`
button.${foo}.${bar} {
  color: #fff;
}
`;

```
