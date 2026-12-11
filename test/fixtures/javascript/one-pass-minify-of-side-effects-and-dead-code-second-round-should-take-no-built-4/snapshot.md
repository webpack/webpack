## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] [[22,23] ][23,24] )[24,25] .[25,26] name[26,30] =[30,31] function[31,39] ([39,40] )[40,41] {[41,42] return[42,48] string[48,51|49,50]="j" }[51,52] ;[52,53] name[53,60] .[60,61] name[61,64] ([64,65] [[65,66] num[66,67] ,[67,68] num[68,69] ][69,70] .[70,71] name[71,75] ([75,76] string[76,79|77,78]="-" )[79,80] )[80,81] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body[0]: ExpressionStatement[0,53]
    expression: AssignmentExpression[0,52] operator="="
      left: MemberExpression[0,30]
        object: CallExpression[0,25]
          callee: MemberExpression[0,21]
            object: Identifier[0,6] name="Object"
            property: Identifier[7,21] name="getPrototypeOf"
          arguments: ArrayExpression[22,24]
        property: Identifier[26,30] name="join"
      right: FunctionExpression[31,52]
        body: BlockStatement[41,52]
          body: ReturnStatement[42,51]
            argument: Literal[48,51] value="j" raw="\"j\""
  body[1]: ExpressionStatement[53,81]
    expression: CallExpression[53,81]
      callee: MemberExpression[53,64]
        object: Identifier[53,60] name="console"
        property: Identifier[61,64] name="log"
      arguments: CallExpression[65,80]
        callee: MemberExpression[65,75]
          object: ArrayExpression[65,70]
            elements[0]: Literal[66,67] value=1 raw="1"
            elements[1]: Literal[68,69] value=2 raw="2"
          property: Identifier[71,75] name="join"
        arguments: Literal[76,79] value="-" raw="\"-\""
```

## prints {"mode":"beautify"}: code

```
Object.getPrototypeOf([]).join =
  function() {
    return "j";
  };
console.log([1, 2].join("-"));
```

## prints {"mode":"minify"}: code

```
Object.getPrototypeOf([]).join=function(){return"j"};console.log([1,2].join("-"));
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false}: code

```
Object.getPrototypeOf([]).join=function(){return"j"},console.log([1,2].join("-"));
```

## prints {"mode":"copy"}: code

```
Object.getPrototypeOf([]).join=function(){return"j"};console.log([1,2].join("-"))
```
