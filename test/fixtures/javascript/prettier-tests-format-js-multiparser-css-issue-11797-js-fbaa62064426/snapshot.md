## tokenizes: tokens

```
const[0,5] name[6,16] =[17,18] name[19,22] `[22,23] template[23,56] ${[56,58] name[58,62] ?[63,64] string[65,77|66,76]="translateY" :[78,79] string[80,92|81,91]="translateX" }[92,93] template[93,94] ${[94,96] name[96,107] +/-[108,109] name[110,122] }[122,123] template[123,128] `[128,129] ;[129,130] const[132,137] name[138,148] =[149,150] name[151,154] `[154,155] template[155,169] ${[169,171] name[171,175] }[175,176] template[176,184] `[184,185] ;[185,186] const[188,193] name[194,204] =[205,206] name[207,210] `[210,211] template[211,225] ${[225,227] name[227,231] }[231,232] template[232,241] `[241,242] ;[242,243] end=244
```

## parses: tree

```
Program[0,244] sourceType="module"
  body[0]: VariableDeclaration[0,130] kind="const"
    declarations: VariableDeclarator[6,129]
      id: Identifier[6,16] name="paragraph1"
      init: TaggedTemplateExpression[19,129]
        tag: Identifier[19,22] name="css"
        quasi: TemplateLiteral[22,129]
          quasis[0]: TemplateElement[23,56] value={"raw":"\n  font-size: 12px;\n  transform: ","cooked":"\n  font-size: 12px;\n  transform: "}
          quasis[1]: TemplateElement[93,94] value={"raw":"(","cooked":"("}
          quasis[2]: TemplateElement[123,128] value={"raw":"px);\n","cooked":"px);\n"} tail
          expressions[0]: ConditionalExpression[58,92]
            test: Identifier[58,62] name="vert"
            consequent: Literal[65,77] value="translateY" raw="'translateY'"
            alternate: Literal[80,92] value="translateX" raw="'translateX'"
          expressions[1]: BinaryExpression[96,122] operator="+"
            left: Identifier[96,107] name="translation"
            right: Identifier[110,122] name="handleOffset"
  body[1]: VariableDeclaration[132,186] kind="const"
    declarations: VariableDeclarator[138,185]
      id: Identifier[138,148] name="paragraph2"
      init: TaggedTemplateExpression[151,185]
        tag: Identifier[151,154] name="css"
        quasi: TemplateLiteral[154,185]
          quasis[0]: TemplateElement[155,169] value={"raw":"\n  transform: ","cooked":"\n  transform: "}
          quasis[1]: TemplateElement[176,184] value={"raw":"(30px);\n","cooked":"(30px);\n"} tail
          expressions: Identifier[171,175] name="expr"
  body[2]: VariableDeclaration[188,243] kind="const"
    declarations: VariableDeclarator[194,242]
      id: Identifier[194,204] name="paragraph3"
      init: TaggedTemplateExpression[207,242]
        tag: Identifier[207,210] name="css"
        quasi: TemplateLiteral[210,242]
          quasis[0]: TemplateElement[211,225] value={"raw":"\n  transform: ","cooked":"\n  transform: "}
          quasis[1]: TemplateElement[232,241] value={"raw":" (30px);\n","cooked":" (30px);\n"} tail
          expressions: Identifier[227,231] name="expr"
```

## prints {"mode":"beautify"}: code

```
const paragraph1 = css`
  font-size: 12px;
  transform: ${vert ? "translateY" : "translateX"}(${translation + handleOffset}px);
`;

const paragraph2 = css`
  transform: ${expr}(30px);
`;

const paragraph3 = css`
  transform: ${expr} (30px);
`;
```

## prints {"mode":"minify"}: code

```
const paragraph1=css`
  font-size: 12px;
  transform: ${vert?"translateY":"translateX"}(${translation+handleOffset}px);
`;const paragraph2=css`
  transform: ${expr}(30px);
`;const paragraph3=css`
  transform: ${expr} (30px);
`;
```

## prints {"mode":"copy"}: code

```
const paragraph1 = css`
  font-size: 12px;
  transform: ${vert ? 'translateY' : 'translateX'}(${translation + handleOffset}px);
`;

const paragraph2 = css`
  transform: ${expr}(30px);
`;

const paragraph3 = css`
  transform: ${expr} (30px);
`;

```
