## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] name[12,19] .[19,20] name[20,23] ([23,24] name[24,25] ([25,26] )[26,27] )[27,28] ;[28,29] var[29,32] name[33,34] =[34,35] string[35,38|36,37]="a" ;[38,39] function[39,47] name[48,49] ([49,50] )[50,51] {[51,52] if[52,54] ([54,55] {[55,56] [[56,57] name[57,58] ][58,59] :[59,60] num[60,61] }[61,62] .[62,63] name[63,64] )[64,65] return[65,71] num[72,73] ;[73,74] return[74,80] num[81,82] }[82,83] }[83,84] )[84,85] ([85,86] )[86,87] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body: ExpressionStatement[0,87]
    expression: CallExpression[0,87]
      callee: FunctionExpression[1,84]
        body: BlockStatement[11,84]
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
              body[0]: IfStatement[52,74]
                test: MemberExpression[55,64]
                  object: ObjectExpression[55,62]
                    properties: Property[56,61] computed kind="init"
                      key: Identifier[57,58] name="k"
                      value: Literal[60,61] value=1 raw="1"
                  property: Identifier[63,64] name="a"
                consequent: ReturnStatement[65,74]
                  argument: Literal[72,73] value=2 raw="2"
              body[1]: ReturnStatement[74,82]
                argument: Literal[81,82] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    console.log(f());
    var k = "a";
    function f() {
      if ({ [k]: 1 }.a) return 2;
      return 3;
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){console.log(f());var k="a";function f(){if({[k]:1}.a)return 2;return 3}})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){console.log(function(){return{[k]:1}.a?2:3}());var k="a"}();
```

## prints {"mode":"copy"}: code

```
(function(){console.log(f());var k="a";function f(){if({[k]:1}.a)return 2;return 3}})()
```
