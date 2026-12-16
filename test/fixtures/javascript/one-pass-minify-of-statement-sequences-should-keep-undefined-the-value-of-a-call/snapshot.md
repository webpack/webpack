## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] [[18,19] ][19,20] ;[20,21] function[21,29] name[30,31] ([31,32] )[32,33] {[33,34] return[34,40] void[41,45] name[46,47] .[47,48] name[48,52] ([52,53] num[53,54] )[54,55] }[55,56] function[56,64] name[65,66] ([66,67] )[67,68] {[68,69] return[69,75] function[76,84] ([84,85] )[85,86] {[86,87] name[87,88] .[88,89] name[89,93] ([93,94] num[94,95] )[95,96] }[96,97] ([97,98] )[98,99] }[99,100] name[100,107] .[107,108] name[108,111] ([111,112] name[112,113] ([113,114] )[114,115] ,[115,116] name[116,117] ([117,118] )[118,119] ,[119,120] name[120,121] .[121,122] name[122,128] )[128,129] }[129,130] )[130,131] ([131,132] )[132,133] end=133
```

## parses: tree

```
Program[0,133] sourceType="module"
  body: ExpressionStatement[0,133]
    expression: CallExpression[0,133]
      callee: FunctionExpression[1,130]
        body: BlockStatement[11,130]
          body[0]: VariableDeclaration[12,21] kind="var"
            declarations: VariableDeclarator[16,20]
              id: Identifier[16,17] name="l"
              init: ArrayExpression[18,20]
          body[1]: FunctionDeclaration[21,56]
            id: Identifier[30,31] name="t"
            body: BlockStatement[33,56]
              body: ReturnStatement[34,55]
                argument: UnaryExpression[41,55] prefix operator="void"
                  argument: CallExpression[46,55]
                    callee: MemberExpression[46,52]
                      object: Identifier[46,47] name="l"
                      property: Identifier[48,52] name="push"
                    arguments: Literal[53,54] value=1 raw="1"
          body[2]: FunctionDeclaration[56,100]
            id: Identifier[65,66] name="u"
            body: BlockStatement[68,100]
              body: ReturnStatement[69,99]
                argument: CallExpression[76,99]
                  callee: FunctionExpression[76,97]
                    body: BlockStatement[86,97]
                      body: ExpressionStatement[87,96]
                        expression: CallExpression[87,96]
                          callee: MemberExpression[87,93]
                            object: Identifier[87,88] name="l"
                            property: Identifier[89,93] name="push"
                          arguments: Literal[94,95] value=2 raw="2"
          body[3]: ExpressionStatement[100,129]
            expression: CallExpression[100,129]
              callee: MemberExpression[100,111]
                object: Identifier[100,107] name="console"
                property: Identifier[108,111] name="log"
              arguments[0]: CallExpression[112,115]
                callee: Identifier[112,113] name="t"
              arguments[1]: CallExpression[116,119]
                callee: Identifier[116,117] name="u"
              arguments[2]: MemberExpression[120,128]
                object: Identifier[120,121] name="l"
                property: Identifier[122,128] name="length"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var l = [];
    function t() {
      return void l.push(1);
    }
    function u() {
      return function () {
        l.push(2);
      }();
    }
    console.log(t(), u(), l.length);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var l=[];function t(){return void l.push(1)}function u(){return function(){l.push(2)}()}console.log(t(),u(),l.length)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){var l=[];console.log(function(){l.push(1)}(),function(){l.push(2)}(),l.length)}();
```

## prints {"mode":"copy"}: code

```
(function(){var l=[];function t(){return void l.push(1)}function u(){return function(){l.push(2)}()}console.log(t(),u(),l.length)})()
```
