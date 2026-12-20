## tokenizes: tokens

```
const[0,5] name[6,7] =[7,8] name[8,9] =>[9,11] ([11,12] )[12,13] =>[13,15] [[15,16] name[16,20] ([20,21] string[21,26|22,25]="x=7" )[26,27] ,[27,28] name[28,29] ][29,30] ;[30,31] const[31,36] name[37,38] =[38,39] name[39,40] ([40,41] num[41,42] )[42,43] ,[43,44] name[44,45] =[45,46] name[46,47] ([47,48] num[48,49] )[49,50] ;[50,51] name[51,58] .[58,59] name[59,62] ([62,63] name[63,64] ([64,65] )[65,66] .[66,67] name[67,71] ([71,72] string[72,75|73,74]="," )[75,76] ,[76,77] name[77,78] ([78,79] )[79,80] .[80,81] name[81,85] ([85,86] string[86,89|87,88]="," )[89,90] )[90,91] ;[91,92] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body[0]: VariableDeclaration[0,31] kind="const"
    declarations: VariableDeclarator[6,30]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[8,30] expression
        params: Identifier[8,9] name="x"
        body: ArrowFunctionExpression[11,30] expression
          body: ArrayExpression[15,30]
            elements[0]: CallExpression[16,27]
              callee: Identifier[16,20] name="eval"
              arguments: Literal[21,26] value="x=7" raw="\"x=7\""
            elements[1]: Identifier[28,29] name="x"
  body[1]: VariableDeclaration[31,51] kind="const"
    declarations[0]: VariableDeclarator[37,43]
      id: Identifier[37,38] name="a"
      init: CallExpression[39,43]
        callee: Identifier[39,40] name="f"
        arguments: Literal[41,42] value=2 raw="2"
    declarations[1]: VariableDeclarator[44,50]
      id: Identifier[44,45] name="b"
      init: CallExpression[46,50]
        callee: Identifier[46,47] name="f"
        arguments: Literal[48,49] value=2 raw="2"
  body[2]: ExpressionStatement[51,92]
    expression: CallExpression[51,91]
      callee: MemberExpression[51,62]
        object: Identifier[51,58] name="console"
        property: Identifier[59,62] name="log"
      arguments[0]: CallExpression[63,76]
        callee: MemberExpression[63,71]
          object: CallExpression[63,66]
            callee: Identifier[63,64] name="a"
          property: Identifier[67,71] name="join"
        arguments: Literal[72,75] value="," raw="\",\""
      arguments[1]: CallExpression[77,90]
        callee: MemberExpression[77,85]
          object: CallExpression[77,80]
            callee: Identifier[77,78] name="b"
          property: Identifier[81,85] name="join"
        arguments: Literal[86,89] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
const f = (x) => () => [eval("x=7"), x];
const a = f(2), b = f(2);
console.log(a().join(","), b().join(","));
```

## prints {"mode":"minify"}: code

```
const f=x=>()=>[eval("x=7"),x];const a=f(2),b=f(2);console.log(a().join(","),b().join(","));
```

## prints {"compress":{"toplevel":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
const f=x=>()=>[eval(`x=7`),x],a=f(2),b=f(2);console.log(a().join(`,`),b().join(`,`));
```

## prints {"mode":"copy"}: code

```
const f=x=>()=>[eval("x=7"),x];const a=f(2),b=f(2);console.log(a().join(","),b().join(","));

```
