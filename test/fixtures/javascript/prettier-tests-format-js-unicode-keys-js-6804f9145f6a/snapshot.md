## tokenizes: tokens

```
([0,1] {[1,2] string[2,19|3,18]="この事はつもり素晴らしいことさ" :[19,20] string[21,29|22,28]="35jL9V" }[29,30] )[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,31]
    expression: ObjectExpression[1,30]
      properties: Property[2,29] kind="init"
        key: Literal[2,19] value="この事はつもり素晴らしいことさ" raw="'この事はつもり素晴らしいことさ'"
        value: Literal[21,29] value="35jL9V" raw="'35jL9V'"
```

## prints {"mode":"beautify"}: code

```
({ "この事はつもり素晴らしいことさ": "35jL9V" });
```

## prints {"mode":"minify"}: code

```
({"この事はつもり素晴らしいことさ":"35jL9V"});
```

## prints {"mode":"copy"}: code

```
({'この事はつもり素晴らしいことさ': '35jL9V'})

```
