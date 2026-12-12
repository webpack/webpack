## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] name[8,13] function[14,22] ([23,24] )[24,25] {[26,27] return[28,34] name[35,36] ;[36,37] }[38,39] ;[39,40] var[41,44] name[45,46] =[47,48] name[49,54] name[55,56] =>[57,59] name[60,61] +/-[62,63] name[64,65] ;[65,66] class[67,72] name[73,74] {[75,76] name[77,78] =[79,80] name[81,82] ;[82,83] name[84,90] {[91,92] name[93,96] name[97,98] =[99,100] name[101,102] ;[102,103] }[104,105] }[106,107] switch[108,114] ([115,116] name[116,117] )[117,118] {[119,120] case[121,125] num[126,127] :[127,128] name[129,132] name[133,134] =[135,136] name[137,138] ;[138,139] }[140,141] name[142,145] name[146,147] ;[147,148] export[149,155] {[156,157] name[158,159] }[160,161] ;[161,162] end=162
```

## parses: tree

```
Program[0,162] sourceType="module"
  body[0]: VariableDeclaration[0,40] kind="var"
    declarations: VariableDeclarator[4,39]
      id: Identifier[4,5] name="f"
      init: FunctionExpression[8,39] async
        body: BlockStatement[26,39]
          body: ReturnStatement[28,37]
            argument: Identifier[35,36] name="a"
  body[1]: VariableDeclaration[41,66] kind="var"
    declarations: VariableDeclarator[45,65]
      id: Identifier[45,46] name="g"
      init: ArrowFunctionExpression[49,65] expression async
        params: Identifier[55,56] name="x"
        body: BinaryExpression[60,65] operator="+"
          left: Identifier[60,61] name="x"
          right: Identifier[64,65] name="b"
  body[2]: ClassDeclaration[67,107]
    id: Identifier[73,74] name="C"
    body: ClassBody[75,107]
      body[0]: PropertyDefinition[77,83]
        key: Identifier[77,78] name="x"
        value: Identifier[81,82] name="c"
      body[1]: StaticBlock[84,105]
        body: VariableDeclaration[93,103] kind="let"
          declarations: VariableDeclarator[97,102]
            id: Identifier[97,98] name="q"
            init: Identifier[101,102] name="d"
  body[3]: SwitchStatement[108,141]
    discriminant: Identifier[116,117] name="e"
    cases: SwitchCase[121,139]
      test: Literal[126,127] value=1 raw="1"
      consequent: VariableDeclaration[129,139] kind="let"
        declarations: VariableDeclarator[133,138]
          id: Identifier[133,134] name="h"
          init: Identifier[137,138] name="i"
  body[4]: VariableDeclaration[142,148] kind="let"
    declarations: VariableDeclarator[146,147]
      id: Identifier[146,147] name="a"
  body[5]: ExportNamedDeclaration[149,162]
    specifiers: ExportSpecifier[158,159]
      local: Identifier[158,159] name="a"
      exported: Identifier[158,159] name="a"
```

## prints {"mode":"beautify"}: code

```
var f =
  async function() {
    return a;
  };
var g = async x => x + b;
class C {
  x=c;
  static {
    let q = d;
  }
}
switch (e) {
  case 1:
  let h = i;
}
let a;
export { a };
```

## prints {"mode":"minify"}: code

```
var f=async function(){return a};var g=async x=>x+b;class C{x=c;static{let q=d}}switch(e){case 1:let h=i}let a;export{a};
```

## prints {"mode":"copy"}: code

```
var f = async function () { return a; }; var g = async x => x + b; class C { x = c; static { let q = d; } } switch (e) { case 1: let h = i; } let a; export { a };
```
