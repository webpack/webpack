## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,20] ,[20,21] name[21,27] )[27,28] {[28,29] return[29,35] name[36,40] ?[40,41] string[41,47|42,46]="same" :[47,48] name[48,54] ([54,55] )[55,56] ?[56,57] string[57,61|58,60]="sa" +/-[61,62] string[62,66|63,65]="me" :[66,67] string[67,73|68,72]="same" }[73,74] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body: FunctionDeclaration[0,74]
    id: Identifier[9,15] name="choose"
    params[0]: Identifier[16,20] name="flag"
    params[1]: Identifier[21,27] name="effect"
    body: BlockStatement[28,74]
      body: ReturnStatement[29,73]
        argument: ConditionalExpression[36,73]
          test: Identifier[36,40] name="flag"
          consequent: Literal[41,47] value="same" raw="\"same\""
          alternate: ConditionalExpression[48,73]
            test: CallExpression[48,56]
              callee: Identifier[48,54] name="effect"
            consequent: BinaryExpression[57,66] operator="+"
              left: Literal[57,61] value="sa" raw="\"sa\""
              right: Literal[62,66] value="me" raw="\"me\""
            alternate: Literal[67,73] value="same" raw="\"same\""
```

## prints {"mode":"beautify"}: code

```
function choose(flag, effect) {
  return flag ? "same" : effect() ? "sa" + "me" : "same";
}
```

## prints {"mode":"minify"}: code

```
function choose(flag,effect){return flag?"same":effect()?"sa"+"me":"same"}
```

## prints {"mode":"minify","ecma":2020,"compress":{"defaults":false,"conditionals":true,"evaluate":true,"side_effects":true},"mangle":false,"module":false,"sourceType":"script"}: code

```
function choose(flag,effect){return flag||effect(),`same`}
```

## prints {"mode":"copy"}: code

```
function choose(flag,effect){return flag?"same":effect()?"sa"+"me":"same"}

```

## prints {"mode":"minify","ecma":2020,"compress":{"defaults":false,"conditionals":true,"evaluate":true,"side_effects":true},"mangle":false,"module":false}: code

```
function choose(flag,effect){return flag||effect(),`same`}
```

## prints {"mode":"minify","ecma":2020,"compress":{"defaults":false,"conditionals":true,"evaluate":true,"side_effects":true},"mangle":false,"module":false,"map":true}: code

```
function choose(flag,effect){return flag||effect(),`same`}
```

## prints {"mode":"minify","ecma":2020,"compress":{"defaults":false,"conditionals":true,"evaluate":true,"side_effects":true},"mangle":false,"module":false,"map":true}: map

```
1:0 function  <- 1:0
1:9 choose( <- 1:9 choose
1:16 flag, <- 1:16 flag
1:21 effect){ <- 1:21 effect
1:29 return  <- 1:29
1:36 flag|| <- 1:36 flag
1:42 effect(), <- 1:48 effect
1:51 `same`} <- 1:41
```
