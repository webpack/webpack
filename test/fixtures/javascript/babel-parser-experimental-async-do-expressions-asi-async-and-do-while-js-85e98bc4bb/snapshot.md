## tokenizes: tokens

```
name[0,5] do[6,8] {[9,10] num[13,15] }[16,17] while[18,23] ([24,25] false[25,30] )[30,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExpressionStatement[0,5]
    expression: Identifier[0,5] name="async"
  body[1]: DoWhileStatement[6,32]
    body: BlockStatement[9,17]
      body: ExpressionStatement[13,15]
        expression: Literal[13,15] value=42 raw="42"
    test: Literal[25,30] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
async;
do {
  42;
} while (false);
```

## prints {"mode":"minify"}: code

```
async;do{42}while(false);
```

## prints {"mode":"copy"}: code

```
async
do {
  42
}
while (false);

```
