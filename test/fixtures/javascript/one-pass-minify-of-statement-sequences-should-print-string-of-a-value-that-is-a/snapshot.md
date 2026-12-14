## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] num[6,7] ,[7,8] name[8,9] =[9,10] {[10,11] name[11,19] ([19,20] )[20,21] {[21,22] return[22,28] string[28,31|29,30]="t" }[31,32] ,[32,33] name[33,40] ([40,41] )[41,42] {[42,43] return[43,49] string[49,52|50,51]="v" }[52,53] }[53,54] ;[54,55] var[55,58] name[59,60] =[60,61] name[61,67] ([67,68] name[68,69] +/-[69,70] string[70,75|71,74]="str" )[75,76] ,[76,77] name[77,78] =[78,79] [[79,80] name[80,86] ([86,87] string[87,92|88,91]="str" +/-[92,93] name[93,94] )[94,95] ,[95,96] name[96,102] ([102,103] `[103,104] template[104,105] ${[105,107] name[107,108] }[108,109] template[109,109] `[109,110] )[110,111] ,[111,112] name[112,118] ([118,119] string[119,122|120,121]="q" )[122,123] ][123,124] ;[124,125] name[125,132] .[132,133] name[133,136] ([136,137] name[137,138] ,[138,139] name[139,140] ,[140,141] name[141,147] ([147,148] name[148,149] +/-[149,150] string[150,153|151,152]="s" )[153,154] .[154,155] name[155,161] ,[161,162] name[162,168] ([168,169] name[169,170] )[170,171] ,[171,172] name[172,178] ([178,179] name[179,180] +/-[180,181] string[181,184|182,183]="!" ,[184,185] num[185,186] )[186,187] ,[187,188] ([188,189] function[189,197] ([197,198] name[198,204] )[204,205] {[205,206] return[206,212] name[213,219] ([219,220] name[220,221] +/-[221,222] string[222,225|223,224]="s" )[225,226] }[226,227] )[227,228] ([228,229] function[229,237] ([237,238] name[238,239] )[239,240] {[240,241] return[241,247] string[247,250|248,249]="f" +/-[250,251] name[251,252] }[252,253] )[253,254] )[254,255] end=255
```

## parses: tree

```
Program[0,255] sourceType="module"
  body[0]: VariableDeclaration[0,55] kind="var"
    declarations[0]: VariableDeclarator[4,7]
      id: Identifier[4,5] name="x"
      init: Literal[6,7] value=1 raw="1"
    declarations[1]: VariableDeclarator[8,54]
      id: Identifier[8,9] name="o"
      init: ObjectExpression[10,54]
        properties[0]: Property[11,32] method kind="init"
          key: Identifier[11,19] name="toString"
          value: FunctionExpression[19,32]
            body: BlockStatement[21,32]
              body: ReturnStatement[22,31]
                argument: Literal[28,31] value="t" raw="\"t\""
        properties[1]: Property[33,53] method kind="init"
          key: Identifier[33,40] name="valueOf"
          value: FunctionExpression[40,53]
            body: BlockStatement[42,53]
              body: ReturnStatement[43,52]
                argument: Literal[49,52] value="v" raw="\"v\""
  body[1]: VariableDeclaration[55,125] kind="var"
    declarations[0]: VariableDeclarator[59,76]
      id: Identifier[59,60] name="a"
      init: CallExpression[61,76]
        callee: Identifier[61,67] name="String"
        arguments: BinaryExpression[68,75] operator="+"
          left: Identifier[68,69] name="x"
          right: Literal[70,75] value="str" raw="\"str\""
    declarations[1]: VariableDeclarator[77,124]
      id: Identifier[77,78] name="b"
      init: ArrayExpression[79,124]
        elements[0]: CallExpression[80,95]
          callee: Identifier[80,86] name="String"
          arguments: BinaryExpression[87,94] operator="+"
            left: Literal[87,92] value="str" raw="\"str\""
            right: Identifier[93,94] name="o"
        elements[1]: CallExpression[96,111]
          callee: Identifier[96,102] name="String"
          arguments: TemplateLiteral[103,110]
            quasis[0]: TemplateElement[104,105] value={"raw":"a","cooked":"a"}
            quasis[1]: TemplateElement[109,109] value={"raw":"","cooked":""} tail
            expressions: Identifier[107,108] name="x"
        elements[2]: CallExpression[112,123]
          callee: Identifier[112,118] name="String"
          arguments: Literal[119,122] value="q" raw="\"q\""
  body[2]: ExpressionStatement[125,255]
    expression: CallExpression[125,255]
      callee: MemberExpression[125,136]
        object: Identifier[125,132] name="console"
        property: Identifier[133,136] name="log"
      arguments[0]: Identifier[137,138] name="a"
      arguments[1]: Identifier[139,140] name="b"
      arguments[2]: MemberExpression[141,161]
        object: CallExpression[141,154]
          callee: Identifier[141,147] name="String"
          arguments: BinaryExpression[148,153] operator="+"
            left: Identifier[148,149] name="x"
            right: Literal[150,153] value="s" raw="\"s\""
        property: Identifier[155,161] name="length"
      arguments[3]: CallExpression[162,171]
        callee: Identifier[162,168] name="String"
        arguments: Identifier[169,170] name="x"
      arguments[4]: CallExpression[172,187]
        callee: Identifier[172,178] name="String"
        arguments[0]: BinaryExpression[179,184] operator="+"
          left: Identifier[179,180] name="o"
          right: Literal[181,184] value="!" raw="\"!\""
        arguments[1]: Literal[185,186] value=2 raw="2"
      arguments[5]: CallExpression[188,254]
        callee: FunctionExpression[189,227]
          params: Identifier[198,204] name="String"
          body: BlockStatement[205,227]
            body: ReturnStatement[206,226]
              argument: CallExpression[213,226]
                callee: Identifier[213,219] name="String"
                arguments: BinaryExpression[220,225] operator="+"
                  left: Identifier[220,221] name="x"
                  right: Literal[222,225] value="s" raw="\"s\""
        arguments: FunctionExpression[229,253]
          params: Identifier[238,239] name="v"
          body: BlockStatement[240,253]
            body: ReturnStatement[241,252]
              argument: BinaryExpression[247,252] operator="+"
                left: Literal[247,250] value="f" raw="\"f\""
                right: Identifier[251,252] name="v"
```

## prints {"mode":"beautify"}: code

```
var x = 1,
o =
  {
    toString() {
      return "t";
    },
    valueOf() {
      return "v";
    }
  };
var a = String(x + "str"),
b = [String("str" + o), String(`a${x}`), String("q")];
console.log(
  a,
  b,
  String(x + "s").length,
  String(x),
  String(o + "!", 2),
  function(String) {
    return String(x + "s");
  }(
    function(v) {
      return "f" + v;
    }
  )
);
```

## prints {"mode":"minify"}: code

```
var x=1,o={toString(){return"t"},valueOf(){return"v"}};var a=String(x+"str"),b=[String("str"+o),String(`a${x}`),String("q")];console.log(a,b,String(x+"s").length,String(x),String(o+"!",2),function(String){return String(x+"s")}(function(v){return"f"+v}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x=1,o={toString(){return"t"},valueOf(){return"v"}},a=x+"str",b=["str"+o,`a${x}`,"q"];console.log(a,b,String(x+"s").length,String(x),String(o+"!",2),"f"+(x+"s"));
```

## prints {"mode":"copy"}: code

```
var x=1,o={toString(){return"t"},valueOf(){return"v"}};var a=String(x+"str"),b=[String("str"+o),String(`a${x}`),String("q")];console.log(a,b,String(x+"s").length,String(x),String(o+"!",2),(function(String){return String(x+"s")})(function(v){return"f"+v}))
```
