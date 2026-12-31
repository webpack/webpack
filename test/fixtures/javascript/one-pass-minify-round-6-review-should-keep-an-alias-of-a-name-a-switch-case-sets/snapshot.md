## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] switch[14,20] ([20,21] name[21,22] )[22,23] {[23,24] case[24,28] num[29,30] :[30,31] const[31,36] name[37,38] =[38,39] num[39,40] ;[40,41] case[41,45] num[46,47] :[47,48] const[48,53] name[54,55] =[55,56] name[56,57] ;[57,58] return[58,64] ([64,65] )[65,66] =>[66,68] name[68,69] }[69,70] }[70,71] try[71,74] {[74,75] name[75,76] ([76,77] num[77,78] )[78,79] ;[79,80] name[80,87] .[87,88] name[88,91] ([91,92] string[92,96|93,95]="no" )[96,97] }[97,98] catch[98,103] ([103,104] name[104,105] )[105,106] {[106,107] name[107,114] .[114,115] name[115,118] ([118,119] name[119,120] .[120,121] name[121,125] )[125,126] }[126,127] end=127
```

## parses: tree

```
Program[0,127] sourceType="module"
  body[0]: FunctionDeclaration[0,71]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="n"
    body: BlockStatement[13,71]
      body: SwitchStatement[14,70]
        discriminant: Identifier[21,22] name="n"
        cases[0]: SwitchCase[24,41]
          test: Literal[29,30] value=0 raw="0"
          consequent: VariableDeclaration[31,41] kind="const"
            declarations: VariableDeclarator[37,40]
              id: Identifier[37,38] name="x"
              init: Literal[39,40] value=1 raw="1"
        cases[1]: SwitchCase[41,69]
          test: Literal[46,47] value=1 raw="1"
          consequent[0]: VariableDeclaration[48,58] kind="const"
            declarations: VariableDeclarator[54,57]
              id: Identifier[54,55] name="a"
              init: Identifier[56,57] name="x"
          consequent[1]: ReturnStatement[58,69]
            argument: ArrowFunctionExpression[64,69] expression
              body: Identifier[68,69] name="a"
  body[1]: TryStatement[71,127]
    block: BlockStatement[74,98]
      body[0]: ExpressionStatement[75,80]
        expression: CallExpression[75,79]
          callee: Identifier[75,76] name="f"
          arguments: Literal[77,78] value=1 raw="1"
      body[1]: ExpressionStatement[80,97]
        expression: CallExpression[80,97]
          callee: MemberExpression[80,91]
            object: Identifier[80,87] name="console"
            property: Identifier[88,91] name="log"
          arguments: Literal[92,96] value="no" raw="\"no\""
    handler: CatchClause[98,127]
      param: Identifier[104,105] name="e"
      body: BlockStatement[106,127]
        body: ExpressionStatement[107,126]
          expression: CallExpression[107,126]
            callee: MemberExpression[107,118]
              object: Identifier[107,114] name="console"
              property: Identifier[115,118] name="log"
            arguments: MemberExpression[119,125]
              object: Identifier[119,120] name="e"
              property: Identifier[121,125] name="name"
```

## prints {"mode":"beautify"}: code

```
function f(n) {
  switch (n) {
    case 0:
      const x = 1;
    case 1:
      const a = x;
      return () => a;
  }
}
try {
  f(1);
  console.log("no");
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
function f(n){switch(n){case 0:const x=1;case 1:const a=x;return()=>a}}try{f(1);console.log("no")}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
function f(n){switch(n){case 0:const x=1;case 1:const a=x;return()=>a}}try{f(1);console.log("no")}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function f(n){switch(n){case 0:let x=1;case 1:let a=x;return()=>a}}try{f(1),console.log(`no`)}catch(e){console.log(e.name)}
```
