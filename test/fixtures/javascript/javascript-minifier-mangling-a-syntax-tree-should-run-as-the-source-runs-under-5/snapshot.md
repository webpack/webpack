## tokenizes: tokens

```
name[0,6] =[7,8] ([9,10] function[10,18] ([19,20] )[20,21] {[22,23] function[24,32] name[33,34] ([34,35] )[35,36] {[37,38] var[39,42] name[43,51] =[52,53] num[54,55] ;[55,56] try[57,60] {[61,62] throw[63,68] num[69,70] }[71,72] catch[73,78] ([79,80] name[80,85] )[85,86] {[87,88] var[89,92] name[93,98] =[99,100] name[101,106] +/-[107,108] name[109,117] }[118,119] return[120,126] name[127,132] }[133,134] return[135,141] name[142,143] ([143,144] )[144,145] }[146,147] )[147,148] ([148,149] )[149,150] ;[150,151] end=151
```

## parses: tree

```
Program[0,151] sourceType="module"
  body: ExpressionStatement[0,151]
    expression: AssignmentExpression[0,150] operator="="
      left: Identifier[0,6] name="result"
      right: CallExpression[9,150]
        callee: FunctionExpression[10,147]
          body: BlockStatement[22,147]
            body[0]: FunctionDeclaration[24,134]
              id: Identifier[33,34] name="k"
              body: BlockStatement[37,134]
                body[0]: VariableDeclaration[39,56] kind="var"
                  declarations: VariableDeclarator[43,55]
                    id: Identifier[43,51] name="longName"
                    init: Literal[54,55] value=1 raw="1"
                body[1]: TryStatement[57,119]
                  block: BlockStatement[61,72]
                    body: ThrowStatement[63,70]
                      argument: Literal[69,70] value=2 raw="2"
                  handler: CatchClause[73,119]
                    param: Identifier[80,85] name="other"
                    body: BlockStatement[87,119]
                      body: VariableDeclaration[89,117] kind="var"
                        declarations: VariableDeclarator[93,117]
                          id: Identifier[93,98] name="inner"
                          init: BinaryExpression[101,117] operator="+"
                            left: Identifier[101,106] name="other"
                            right: Identifier[109,117] name="longName"
                body[2]: ReturnStatement[120,132]
                  argument: Identifier[127,132] name="inner"
            body[1]: ReturnStatement[135,145]
              argument: CallExpression[142,145]
                callee: Identifier[142,143] name="k"
```

## prints {"mode":"beautify"}: code

```
result =
  function () {
    function k() {
      var longName = 1;
      try {
        throw 2;
      } catch (other) {
        var inner = other + longName;
      }
      return inner;
    }
    return k();
  }();
```

## prints {"mode":"minify"}: code

```
result=function(){function k(){var longName=1;try{throw 2}catch(other){var inner=other+longName}return inner}return k()}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"ie8":true}: code

```
result=function(){function r(){try{throw 2}catch(n){var r=n+1}return r}return r()}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"safari10":true}: code

```
result=function(){function r(){try{throw 2}catch(n){var r=n+1}return r}return r()}();
```

## prints {"mode":"minify","compress":{},"mangle":{"ie8":true,"safari10":true}}: code

```
result=function(){function r(){try{throw 2}catch(n){var r=n+1}return r}return r()}();
```

## prints {"mode":"copy"}: code

```
result = (function () { function k() { var longName = 1; try { throw 2 } catch (other) { var inner = other + longName } return inner } return k() })();
```
