## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] catch[8,13] ([14,15] [[15,16] name[16,17] =[18,19] num[20,21] ][21,22] )[22,23] {[24,25] }[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: TryStatement[0,27]
    block: BlockStatement[4,7]
    handler: CatchClause[8,27]
      param: ArrayPattern[15,22]
        elements: AssignmentPattern[16,21]
          left: Identifier[16,17] name="a"
          right: Literal[20,21] value=0 raw="0"
      body: BlockStatement[24,27]
```

## prints {"mode":"beautify"}: code

```
try {} catch ([a = 0]) {}
```

## prints {"mode":"minify"}: code

```
try{}catch([a=0]){}
```

## prints {"mode":"copy"}: code

```
try { } catch ([a = 0]) { }

```
