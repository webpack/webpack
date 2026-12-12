## tokenizes: tokens

```
try[0,3] {[4,5] num[6,7] ;[7,8] if[8,10] ([11,12] name[12,21] )[21,22] {[23,24] name[29,33] }[36,37] }[38,39] catch[40,45] ([46,47] name[47,50] )[50,51] {[52,53] }[53,54] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: TryStatement[0,54]
    block: BlockStatement[4,39]
      body[0]: ExpressionStatement[6,8]
        expression: Literal[6,7] value=1 raw="1"
      body[1]: IfStatement[8,37]
        test: Identifier[12,21] name="condition"
        consequent: BlockStatement[23,37]
          body: ExpressionStatement[29,33]
            expression: Identifier[29,33] name="body"
    handler: CatchClause[40,54]
      param: Identifier[47,50] name="err"
      body: BlockStatement[52,54]
```

## prints {"mode":"beautify"}: code

```
try {
  1;
  if (condition) {
    body;
  }
} catch (err) {}
```

## prints {"mode":"minify"}: code

```
try{1;if(condition){body}}catch(err){}
```

## prints {"mode":"copy"}: code

```
try {
1;if (condition) {
    body
  }
}
catch (err) {}

```
