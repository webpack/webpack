## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] name[12,19] .[19,20] name[20,23] ([23,24] name[24,25] ([25,26] )[26,27] )[27,28] ;[28,29] var[29,32] name[33,34] =[34,35] string[35,38|36,37]="a" ;[38,39] function[39,47] name[48,49] ([49,50] )[50,51] {[51,52] var[52,55] name[56,57] =[57,58] {[58,59] [[59,60] name[60,61] ][61,62] :[62,63] num[63,64] }[64,65] .[65,66] name[66,67] ;[67,68] name[68,69] ([69,70] name[70,71] )[71,72] ;[72,73] return[73,79] name[80,81] +/-[81,82] name[82,83] }[83,84] function[84,92] name[93,94] ([94,95] )[95,96] {[96,97] }[97,98] }[98,99] )[99,100] ([100,101] )[101,102] end=102
```

## parses: tree

```
Program[0,102] sourceType="module"
  body: ExpressionStatement[0,102]
    expression: CallExpression[0,102]
      callee: FunctionExpression[1,99]
        body: BlockStatement[11,99]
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
          body[2]: FunctionDeclaration[39,84]
            id: Identifier[48,49] name="f"
            body: BlockStatement[51,84]
              body[0]: VariableDeclaration[52,68] kind="var"
                declarations: VariableDeclarator[56,67]
                  id: Identifier[56,57] name="v"
                  init: MemberExpression[58,67]
                    object: ObjectExpression[58,65]
                      properties: Property[59,64] computed kind="init"
                        key: Identifier[60,61] name="k"
                        value: Literal[63,64] value=1 raw="1"
                    property: Identifier[66,67] name="a"
              body[1]: ExpressionStatement[68,73]
                expression: CallExpression[68,72]
                  callee: Identifier[68,69] name="g"
                  arguments: Identifier[70,71] name="v"
              body[2]: ReturnStatement[73,83]
                argument: BinaryExpression[80,83] operator="+"
                  left: Identifier[80,81] name="v"
                  right: Identifier[82,83] name="v"
          body[3]: FunctionDeclaration[84,98]
            id: Identifier[93,94] name="g"
            body: BlockStatement[96,98]
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    console.log(f());
    var k = "a";
    function f() {
      var v = { [k]: 1 }.a;
      g(v);
      return v + v;
    }
    function g() {}
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){console.log(f());var k="a";function f(){var v={[k]:1}.a;g(v);return v+v}function g(){}})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(function(){console.log(function(){var v={[k]:1}.a;return v+v}());var k="a"})();
```

## prints {"mode":"copy"}: code

```
(function(){console.log(f());var k="a";function f(){var v={[k]:1}.a;g(v);return v+v}function g(){}})()
```
