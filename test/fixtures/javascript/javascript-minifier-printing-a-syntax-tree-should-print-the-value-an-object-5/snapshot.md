## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] string[18,21|19,20]="a" ;[21,22] name[22,29] .[29,30] name[30,33] ([33,34] name[34,35] ([35,36] )[36,37] )[37,38] ;[38,39] function[39,47] name[48,49] ([49,50] )[50,51] {[51,52] var[52,55] name[56,57] =[57,58] {[58,59] name[59,60] :[60,61] num[61,62] }[62,63] [[63,64] name[64,65] ][65,66] ;[66,67] name[67,68] ([68,69] name[69,70] )[70,71] ;[71,72] return[72,78] name[79,80] +/-[80,81] name[81,82] }[82,83] function[83,91] name[92,93] ([93,94] )[94,95] {[95,96] }[96,97] }[97,98] )[98,99] ([99,100] )[100,101] end=101
```

## parses: tree

```
Program[0,101] sourceType="module"
  body: ExpressionStatement[0,101]
    expression: CallExpression[0,101]
      callee: FunctionExpression[1,98]
        body: BlockStatement[11,98]
          body[0]: VariableDeclaration[12,22] kind="var"
            declarations: VariableDeclarator[16,21]
              id: Identifier[16,17] name="k"
              init: Literal[18,21] value="a" raw="\"a\""
          body[1]: ExpressionStatement[22,39]
            expression: CallExpression[22,38]
              callee: MemberExpression[22,33]
                object: Identifier[22,29] name="console"
                property: Identifier[30,33] name="log"
              arguments: CallExpression[34,37]
                callee: Identifier[34,35] name="f"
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
    var k = "a";
    console.log(f());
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
(function(){var k="a";console.log(f());function f(){var v={a:1}[k];g(v);return v+v}function g(){}})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(function(){var v=1;return v+v}());
```

## prints {"mode":"copy"}: code

```
(function(){var k="a";console.log(f());function f(){var v={a:1}[k];g(v);return v+v}function g(){}})()
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true}: code

```
console.log(2);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"joinedLiteralLocals"}}: code

```
console.log(2);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"joinedLiteralLocals"}}: check

```
{"profiles":112,"actualScript":56,"actualModule":56,"recovered":true}
```
