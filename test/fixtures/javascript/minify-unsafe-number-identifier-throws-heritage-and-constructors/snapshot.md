## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] name[6,13] .[13,14] name[14,25] ||[25,27] string[27,30|28,29]="x" ;[30,31] try[31,34] {[34,35] class[35,40] name[41,42] extends[43,50] name[51,57] ([57,58] name[58,59] )[59,60] {[60,61] }[61,62] name[62,69] .[69,70] name[70,74] =[74,75] name[75,76] }[76,77] catch[77,82] ([82,83] name[83,84] )[84,85] {[85,86] name[86,93] .[93,94] name[94,97] ([97,98] name[98,99] .[99,100] name[100,104] )[104,105] }[105,106] var[106,109] name[110,111] =[111,112] name[112,118] ([118,119] )[119,120] ;[120,121] try[121,124] {[124,125] name[125,132] .[132,133] name[133,136] ([136,137] name[137,143] ([143,144] name[144,145] )[145,146] )[146,147] }[147,148] catch[148,153] ([153,154] name[154,155] )[155,156] {[156,157] name[157,164] .[164,165] name[165,168] ([168,169] name[169,170] .[170,171] name[171,175] )[175,176] }[176,177] name[177,184] .[184,185] name[185,188] ([188,189] new[189,192] name[193,199] ([199,200] num[200,201] )[201,202] .[202,203] name[203,210] ([210,211] )[211,212] )[212,213] end=214
```

## parses: tree

```
Program[0,214] sourceType="module"
  body[0]: VariableDeclaration[0,31] kind="var"
    declarations: VariableDeclarator[4,30]
      id: Identifier[4,5] name="x"
      init: LogicalExpression[6,30] operator="||"
        left: MemberExpression[6,25]
          object: Identifier[6,13] name="console"
          property: Identifier[14,25] name="numberInput"
        right: Literal[27,30] value="x" raw="'x'"
  body[1]: TryStatement[31,106]
    block: BlockStatement[34,77]
      body[0]: ClassDeclaration[35,62]
        id: Identifier[41,42] name="C"
        superClass: CallExpression[51,60]
          callee: Identifier[51,57] name="Number"
          arguments: Identifier[58,59] name="x"
        body: ClassBody[60,62]
      body[1]: ExpressionStatement[62,76]
        expression: AssignmentExpression[62,76] operator="="
          left: MemberExpression[62,74]
            object: Identifier[62,69] name="console"
            property: Identifier[70,74] name="keep"
          right: Identifier[75,76] name="C"
    handler: CatchClause[77,106]
      param: Identifier[83,84] name="e"
      body: BlockStatement[85,106]
        body: ExpressionStatement[86,105]
          expression: CallExpression[86,105]
            callee: MemberExpression[86,97]
              object: Identifier[86,93] name="console"
              property: Identifier[94,97] name="log"
            arguments: MemberExpression[98,104]
              object: Identifier[98,99] name="e"
              property: Identifier[100,104] name="name"
  body[2]: VariableDeclaration[106,121] kind="var"
    declarations: VariableDeclarator[110,120]
      id: Identifier[110,111] name="s"
      init: CallExpression[112,120]
        callee: Identifier[112,118] name="Symbol"
  body[3]: TryStatement[121,177]
    block: BlockStatement[124,148]
      body: ExpressionStatement[125,147]
        expression: CallExpression[125,147]
          callee: MemberExpression[125,136]
            object: Identifier[125,132] name="console"
            property: Identifier[133,136] name="log"
          arguments: CallExpression[137,146]
            callee: Identifier[137,143] name="Number"
            arguments: Identifier[144,145] name="s"
    handler: CatchClause[148,177]
      param: Identifier[154,155] name="e"
      body: BlockStatement[156,177]
        body: ExpressionStatement[157,176]
          expression: CallExpression[157,176]
            callee: MemberExpression[157,168]
              object: Identifier[157,164] name="console"
              property: Identifier[165,168] name="log"
            arguments: MemberExpression[169,175]
              object: Identifier[169,170] name="e"
              property: Identifier[171,175] name="name"
  body[4]: ExpressionStatement[177,213]
    expression: CallExpression[177,213]
      callee: MemberExpression[177,188]
        object: Identifier[177,184] name="console"
        property: Identifier[185,188] name="log"
      arguments: CallExpression[189,212]
        callee: MemberExpression[189,210]
          object: NewExpression[189,202]
            callee: Identifier[193,199] name="Number"
            arguments: Literal[200,201] value=2 raw="2"
          property: Identifier[203,210] name="valueOf"
```

## prints {"mode":"beautify"}: code

```
var x = console.numberInput || "x";
try {
  class C extends(Number(x)){}
  console.keep = C;
} catch (e) {
  console.log(e.name);
}
var s = Symbol();
try {
  console.log(Number(s));
} catch (e) {
  console.log(e.name);
}
console.log(new Number(2).valueOf());
```

## prints {"mode":"minify"}: code

```
var x=console.numberInput||"x";try{class C extends(Number(x)){}console.keep=C}catch(e){console.log(e.name)}var s=Symbol();try{console.log(Number(s))}catch(e){console.log(e.name)}console.log(new Number(2).valueOf());
```

## prints {"compress":{"defaults":false,"unsafe":true,"unsafe_math":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
var x=console.numberInput||`x`;try{class C extends(Number(x)){}console.keep=C}catch(e){console.log(e.name)}var s=Symbol();try{console.log(+s)}catch(e){console.log(e.name)}console.log(new Number(2).valueOf());
```

## prints {"mode":"copy"}: code

```
var x=console.numberInput||'x';try{class C extends Number(x){}console.keep=C}catch(e){console.log(e.name)}var s=Symbol();try{console.log(Number(s))}catch(e){console.log(e.name)}console.log(new Number(2).valueOf())

```
