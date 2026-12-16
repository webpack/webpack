## tokenizes: tokens

```
name[0,6] =[7,8] ([9,10] function[10,18] ([19,20] )[20,21] {[22,23] var[24,27] name[28,29] =[30,31] string[32,39|33,38]="outer" ;[39,40] function[41,49] name[50,51] ([51,52] )[52,53] {[54,55] try[56,59] {[60,61] throw[62,67] string[68,72|69,71]="in" }[73,74] catch[75,80] ([81,82] name[82,83] )[83,84] {[85,86] return[87,93] name[94,95] }[96,97] }[98,99] return[100,106] name[107,108] ([108,109] )[109,110] +/-[111,112] name[113,114] }[115,116] )[116,117] ([117,118] )[118,119] ;[119,120] end=120
```

## parses: tree

```
Program[0,120] sourceType="module"
  body: ExpressionStatement[0,120]
    expression: AssignmentExpression[0,119] operator="="
      left: Identifier[0,6] name="result"
      right: CallExpression[9,119]
        callee: FunctionExpression[10,116]
          body: BlockStatement[22,116]
            body[0]: VariableDeclaration[24,40] kind="var"
              declarations: VariableDeclarator[28,39]
                id: Identifier[28,29] name="e"
                init: Literal[32,39] value="outer" raw="'outer'"
            body[1]: FunctionDeclaration[41,99]
              id: Identifier[50,51] name="q"
              body: BlockStatement[54,99]
                body: TryStatement[56,97]
                  block: BlockStatement[60,74]
                    body: ThrowStatement[62,72]
                      argument: Literal[68,72] value="in" raw="'in'"
                  handler: CatchClause[75,97]
                    param: Identifier[82,83] name="e"
                    body: BlockStatement[85,97]
                      body: ReturnStatement[87,95]
                        argument: Identifier[94,95] name="e"
            body[2]: ReturnStatement[100,114]
              argument: BinaryExpression[107,114] operator="+"
                left: CallExpression[107,110]
                  callee: Identifier[107,108] name="q"
                right: Identifier[113,114] name="e"
```

## prints {"mode":"beautify"}: code

```
result =
  function () {
    var e = "outer";
    function q() {
      try {
        throw "in";
      } catch (e) {
        return e;
      }
    }
    return q() + e;
  }();
```

## prints {"mode":"minify"}: code

```
result=function(){var e="outer";function q(){try{throw"in"}catch(e){return e}}return q()+e}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"ie8":true}: code

```
result=function(){var r="outer";function t(){try{throw"in"}catch(r){return r}}return t()+r}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"safari10":true}: code

```
result=function(){var r="outer";function t(){try{throw"in"}catch(r){return r}}return t()+r}();
```

## prints {"mode":"minify","compress":{},"mangle":{"ie8":true,"safari10":true}}: code

```
result=function(){var r="outer";function t(){try{throw"in"}catch(r){return r}}return t()+r}();
```

## prints {"mode":"copy"}: code

```
result = (function () { var e = 'outer'; function q() { try { throw 'in' } catch (e) { return e } } return q() + e })();
```
