## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] name[15,18] `[18,19] template[19,28] ${[28,30] name[30,34] +/-[34,35] num[35,37] }[37,38] template[38,38] ${[38,40] name[40,48] }[48,49] template[49,60] ${[60,62] name[62,66] /[66,67] num[67,69] }[69,70] template[70,71] ${[71,73] name[73,81] }[81,82] template[82,89] ${[89,91] name[91,96] }[96,97] template[97,99] `[99,100] ;[100,101] const[103,108] name[109,115] =[116,117] name[118,121] `[121,122] template[122,132] ${[132,134] name[134,138] +/-[139,140] num[141,143] }[143,144] template[144,144] ${[144,146] name[146,154] }[154,155] template[155,167] ${[167,169] name[169,173] /[174,175] num[176,178] }[178,179] template[179,180] ${[180,182] name[182,190] }[190,191] template[191,198] ${[198,200] name[200,205] }[205,206] template[206,208] `[208,209] ;[209,210] const[212,217] name[218,224] =[225,226] name[227,230] `[230,231] template[231,239] ${[239,241] name[241,244] }[244,245] template[245,245] ${[245,247] name[247,250] }[250,251] template[251,258] ${[258,260] name[260,263] }[263,264] template[264,266] `[266,267] ;[267,268] end=269
```

## parses: tree

```
Program[0,269] sourceType="module"
  body[0]: VariableDeclaration[0,101] kind="const"
    declarations: VariableDeclarator[6,100]
      id: Identifier[6,12] name="style1"
      init: TaggedTemplateExpression[15,100]
        tag: Identifier[15,18] name="css"
        quasi: TemplateLiteral[18,100]
          quasis[0]: TemplateElement[19,28] value={"raw":"\n  width:","cooked":"\n  width:"}
          quasis[1]: TemplateElement[38,38] value={"raw":"","cooked":""}
          quasis[2]: TemplateElement[49,60] value={"raw":";\n  border:","cooked":";\n  border:"}
          quasis[3]: TemplateElement[70,71] value={"raw":" ","cooked":" "}
          quasis[4]: TemplateElement[82,89] value={"raw":" solid ","cooked":" solid "}
          quasis[5]: TemplateElement[97,99] value={"raw":";\n","cooked":";\n"} tail
          expressions[0]: BinaryExpression[30,37] operator="+"
            left: Identifier[30,34] name="size"
            right: Literal[35,37] value=10 raw="10"
          expressions[1]: Identifier[40,48] name="sizeUnit"
          expressions[2]: BinaryExpression[62,69] operator="/"
            left: Identifier[62,66] name="size"
            right: Literal[67,69] value=10 raw="10"
          expressions[3]: Identifier[73,81] name="sizeUnit"
          expressions[4]: Identifier[91,96] name="color"
  body[1]: VariableDeclaration[103,210] kind="const"
    declarations: VariableDeclarator[109,209]
      id: Identifier[109,115] name="style2"
      init: TaggedTemplateExpression[118,209]
        tag: Identifier[118,121] name="css"
        quasi: TemplateLiteral[121,209]
          quasis[0]: TemplateElement[122,132] value={"raw":"\n  width: ","cooked":"\n  width: "}
          quasis[1]: TemplateElement[144,144] value={"raw":"","cooked":""}
          quasis[2]: TemplateElement[155,167] value={"raw":";\n  border: ","cooked":";\n  border: "}
          quasis[3]: TemplateElement[179,180] value={"raw":" ","cooked":" "}
          quasis[4]: TemplateElement[191,198] value={"raw":" solid ","cooked":" solid "}
          quasis[5]: TemplateElement[206,208] value={"raw":";\n","cooked":";\n"} tail
          expressions[0]: BinaryExpression[134,143] operator="+"
            left: Identifier[134,138] name="size"
            right: Literal[141,143] value=10 raw="10"
          expressions[1]: Identifier[146,154] name="sizeUnit"
          expressions[2]: BinaryExpression[169,178] operator="/"
            left: Identifier[169,173] name="size"
            right: Literal[176,178] value=10 raw="10"
          expressions[3]: Identifier[182,190] name="sizeUnit"
          expressions[4]: Identifier[200,205] name="color"
  body[2]: VariableDeclaration[212,268] kind="const"
    declarations: VariableDeclarator[218,267]
      id: Identifier[218,224] name="style3"
      init: TaggedTemplateExpression[227,267]
        tag: Identifier[227,230] name="css"
        quasi: TemplateLiteral[230,267]
          quasis[0]: TemplateElement[231,239] value={"raw":"\n  foo: ","cooked":"\n  foo: "}
          quasis[1]: TemplateElement[245,245] value={"raw":"","cooked":""}
          quasis[2]: TemplateElement[251,258] value={"raw":"       ","cooked":"       "}
          quasis[3]: TemplateElement[264,266] value={"raw":";\n","cooked":";\n"} tail
          expressions[0]: Identifier[241,244] name="foo"
          expressions[1]: Identifier[247,250] name="bar"
          expressions[2]: Identifier[260,263] name="baz"
```

## prints {"mode":"beautify"}: code

```
const style1 = css`
  width:${size + 10}${sizeUnit};
  border:${size / 10} ${sizeUnit} solid ${color};
`;

const style2 = css`
  width: ${size + 10}${sizeUnit};
  border: ${size / 10} ${sizeUnit} solid ${color};
`;

const style3 = css`
  foo: ${foo}${bar}       ${baz};
`;
```

## prints {"mode":"minify"}: code

```
const style1=css`
  width:${size+10}${sizeUnit};
  border:${size/10} ${sizeUnit} solid ${color};
`;const style2=css`
  width: ${size+10}${sizeUnit};
  border: ${size/10} ${sizeUnit} solid ${color};
`;const style3=css`
  foo: ${foo}${bar}       ${baz};
`;
```

## prints {"mode":"copy"}: code

```
const style1 = css`
  width:${size+10}${sizeUnit};
  border:${size/10} ${sizeUnit} solid ${color};
`;

const style2 = css`
  width: ${size + 10}${sizeUnit};
  border: ${size / 10} ${sizeUnit} solid ${color};
`;

const style3 = css`
  foo: ${foo}${bar}       ${baz};
`;

```
