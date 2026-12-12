## tokenizes: tokens

```
export[0,6] var[7,10] name[11,17] =[18,19] name[20,25] +/-[26,27] num[28,29] ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExportNamedDeclaration[0,30]
    declaration: VariableDeclaration[7,30] kind="var"
      declarations: VariableDeclarator[11,29]
        id: Identifier[11,17] name="answer"
        init: AwaitExpression[20,29]
          argument: UnaryExpression[26,29] prefix operator="+"
            argument: Literal[28,29] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export var answer = await +1;
```

## prints {"mode":"minify"}: code

```
export var answer=await+1;
```

## prints {"mode":"copy"}: code

```
export var answer = await + 1;

```
