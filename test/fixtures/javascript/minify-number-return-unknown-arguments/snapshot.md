## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,32] ([32,33] name[33,38] )[38,39] {[40,41] return[42,48] +/-[49,50] name[50,55] ;[55,56] }[57,58] name[60,67] .[67,68] name[68,71] ([71,72] name[72,79] ([79,80] name[80,85] ([85,86] )[86,87] )[87,88] ==/!=/===/!==[89,92] num[93,94] ,[94,95] name[96,103] ([103,104] name[104,109] ([109,110] )[110,111] )[111,112] ==/!=/===/!==[113,116] num[117,118] )[118,119] ;[119,120] }[121,122] )[122,123] ([123,124] )[124,125] ;[125,126] end=127
```

## parses: tree

```
Program[0,127] sourceType="module"
  body: ExpressionStatement[0,126]
    expression: CallExpression[0,125]
      callee: FunctionExpression[1,122]
        body: BlockStatement[13,122]
          body[0]: FunctionDeclaration[16,58]
            id: Identifier[25,32] name="numeric"
            params: Identifier[33,38] name="value"
            body: BlockStatement[40,58]
              body: ReturnStatement[42,56]
                argument: UnaryExpression[49,55] prefix operator="+"
                  argument: Identifier[50,55] name="value"
          body[1]: ExpressionStatement[60,120]
            expression: CallExpression[60,119]
              callee: MemberExpression[60,71]
                object: Identifier[60,67] name="console"
                property: Identifier[68,71] name="log"
              arguments[0]: BinaryExpression[72,94] operator="==="
                left: CallExpression[72,88]
                  callee: Identifier[72,79] name="numeric"
                  arguments: CallExpression[80,87]
                    callee: Identifier[80,85] name="input"
                right: Literal[93,94] value=0 raw="0"
              arguments[1]: BinaryExpression[96,118] operator="!=="
                left: CallExpression[96,112]
                  callee: Identifier[96,103] name="numeric"
                  arguments: CallExpression[104,111]
                    callee: Identifier[104,109] name="input"
                right: Literal[117,118] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function numeric(value) {
      return +value;
    }
    console.log(numeric(input()) === 0, numeric(input()) !== 0);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function numeric(value){return+value}console.log(numeric(input())===0,numeric(input())!==0)})();
```

## prints {"mode":"minify","compress":{"inline":false,"reduce_funcs":false,"reduce_vars":false},"mangle":false}: code

```
!function(){function numeric(value){return+value}console.log(numeric(input())==0,numeric(input())!=0)}();
```

## prints {"mode":"copy"}: code

```
(function () {
	function numeric(value) { return +value; }
	console.log(numeric(input()) === 0, numeric(input()) !== 0);
})();

```
