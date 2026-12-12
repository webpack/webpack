## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] .[15,16] name[16,20] =[20,21] function[21,29] ([29,30] )[30,31] {[31,32] return[32,38] string[38,41|39,40]="j" }[41,42] ;[42,43] name[43,50] .[50,51] name[51,54] ([54,55] [[55,56] num[56,57] ,[57,58] num[58,59] ][59,60] .[60,61] name[61,65] ([65,66] string[66,69|67,68]="-" )[69,70] )[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body[0]: ExpressionStatement[0,43]
    expression: AssignmentExpression[0,42] operator="="
      left: MemberExpression[0,20]
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: Identifier[16,20] name="join"
      right: FunctionExpression[21,42]
        body: BlockStatement[31,42]
          body: ReturnStatement[32,41]
            argument: Literal[38,41] value="j" raw="\"j\""
  body[1]: ExpressionStatement[43,71]
    expression: CallExpression[43,71]
      callee: MemberExpression[43,54]
        object: Identifier[43,50] name="console"
        property: Identifier[51,54] name="log"
      arguments: CallExpression[55,70]
        callee: MemberExpression[55,65]
          object: ArrayExpression[55,60]
            elements[0]: Literal[56,57] value=1 raw="1"
            elements[1]: Literal[58,59] value=2 raw="2"
          property: Identifier[61,65] name="join"
        arguments: Literal[66,69] value="-" raw="\"-\""
```

## prints {"mode":"beautify"}: code

```
Array.prototype.join =
  function() {
    return "j";
  };
console.log([1, 2].join("-"));
```

## prints {"mode":"minify"}: code

```
Array.prototype.join=function(){return"j"};console.log([1,2].join("-"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Array.prototype.join=function(){return"j"},console.log([1,2].join("-"));
```

## prints {"mode":"copy"}: code

```
Array.prototype.join=function(){return"j"};console.log([1,2].join("-"))
```
