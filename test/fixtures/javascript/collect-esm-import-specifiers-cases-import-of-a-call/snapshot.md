## tokenizes: tokens

```
import[0,6] ([6,7] name[7,8] ([8,9] string[9,17|10,16]="./nope" )[17,18] )[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: ImportExpression[0,19]
      source: CallExpression[7,18]
        callee: Identifier[7,8] name="f"
        arguments: Literal[9,17] value="./nope" raw="\"./nope\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
import(f("./nope"));
```
