## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] new[12,15] name[16,21] ([21,22] string[22,25|23,24]="e" )[25,26] .[26,27] name[27,34] ,[34,35] [[35,36] num[36,37] ,[37,38] num[38,39] ][39,40] .[40,41] name[41,45] ([45,46] string[46,49|47,48]="-" )[49,50] ,[50,51] name[51,59] ([59,60] num[60,61] )[61,62] )[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: ExpressionStatement[0,63]
    expression: CallExpression[0,63]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: MemberExpression[12,34]
        object: NewExpression[12,26]
          callee: Identifier[16,21] name="Error"
          arguments: Literal[22,25] value="e" raw="\"e\""
        property: Identifier[27,34] name="message"
      arguments[1]: CallExpression[35,50]
        callee: MemberExpression[35,45]
          object: ArrayExpression[35,40]
            elements[0]: Literal[36,37] value=1 raw="1"
            elements[1]: Literal[38,39] value=2 raw="2"
          property: Identifier[41,45] name="join"
        arguments: Literal[46,49] value="-" raw="\"-\""
      arguments[2]: CallExpression[51,62]
        callee: Identifier[51,59] name="isFinite"
        arguments: Literal[60,61] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log(new Error("e").message, [1, 2].join("-"), isFinite(1));
```

## prints {"mode":"minify"}: code

```
console.log(new Error("e").message,[1,2].join("-"),isFinite(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(Error("e").message,"1-2",!0);
```

## prints {"mode":"copy"}: code

```
console.log(new Error("e").message,[1,2].join("-"),isFinite(1))
```
