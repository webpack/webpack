## tokenizes: tokens

```
{[0,1] do[2,4] {[5,6] }[7,8] while[9,14] ([15,16] false[16,21] )[21,22] ;[22,23] false[23,28] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: BlockStatement[0,30]
    body[0]: DoWhileStatement[2,23]
      body: BlockStatement[5,8]
      test: Literal[16,21] value=false raw="false"
    body[1]: ExpressionStatement[23,28]
      expression: Literal[23,28] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
{
  do {} while (false);
  false;
}
```

## prints {"mode":"minify"}: code

```
{do{}while(false);false}
```

## prints {"mode":"copy"}: code

```
{ do { } while (false);false }
```
