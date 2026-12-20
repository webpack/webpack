## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] name[12,19] .[19,20] name[20,23] ([23,24] name[24,25] ([25,26] )[26,27] )[27,28] ;[28,29] var[29,32] name[33,34] =[34,35] string[35,38|36,37]="a" ;[38,39] function[39,47] name[48,49] ([49,50] )[50,51] {[51,52] var[52,55] name[56,57] =[57,58] {[58,59] name[59,60] :[60,61] num[61,62] }[62,63] [[63,64] name[64,65] ][65,66] ;[66,67] name[67,68] ([68,69] name[69,70] )[70,71] ;[71,72] return[72,78] name[79,80] +/-[80,81] name[81,82] }[82,83] function[83,91] name[92,93] ([93,94] )[94,95] {[95,96] }[96,97] }[97,98] )[98,99] ([99,100] )[100,101] end=101
```

## parses: tree

```
Program[0,101] sourceType="module"
  body: ExpressionStatement[0,101]
    expression: CallExpression[0,101]
      callee: FunctionExpression[1,98]
        body: BlockStatement[11,98]
          body[0]: ExpressionStatement[12,29]
            expression: CallExpression[12,28]
              callee: MemberExpression[12,23]
                object: Identifier[12,19] name="console"
                property: Identifier[20,23] name="log"
              arguments: CallExpression[24,27]
                callee: Identifier[24,25] name="f"
          body[1]: VariableDeclaration[29,39] kind="var"
            declarations: VariableDeclarator[33,38]
              id: Identifier[33,34] name="k"
              init: Literal[35,38] value="a" raw="\"a\""
          body[2]: FunctionDeclaration[39,83]
            id: Identifier[48,49] name="f"
            body: BlockStatement[51,83]
              body[0]: VariableDeclaration[52,67] kind="var"
                declarations: VariableDeclarator[56,66]
                  id: Identifier[56,57] name="v"
                  init: MemberExpression[58,66] computed
                    object: ObjectExpression[58,63]
                      properties: Property[59,62] kind="init"
                        key: Identifier[59,60] name="a"
                        value: Literal[61,62] value=1 raw="1"
                    property: Identifier[64,65] name="k"
              body[1]: ExpressionStatement[67,72]
                expression: CallExpression[67,71]
                  callee: Identifier[67,68] name="g"
                  arguments: Identifier[69,70] name="v"
              body[2]: ReturnStatement[72,82]
                argument: BinaryExpression[79,82] operator="+"
                  left: Identifier[79,80] name="v"
                  right: Identifier[81,82] name="v"
          body[3]: FunctionDeclaration[83,97]
            id: Identifier[92,93] name="g"
            body: BlockStatement[95,97]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    console.log(f());
    var k = "a";
    function f() {
      var v = { a: 1 }[k];
      g(v);
      return v + v;
    }
    function g() {}
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){console.log(f());var k="a";function f(){var v={a:1}[k];g(v);return v+v}function g(){}})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){console.log(function(){var v={a:1}[k];return v+v}());var k="a"}();
```

## prints {"mode":"copy"}: code

```
(function(){console.log(f());var k="a";function f(){var v={a:1}[k];g(v);return v+v}function g(){}})()
```
