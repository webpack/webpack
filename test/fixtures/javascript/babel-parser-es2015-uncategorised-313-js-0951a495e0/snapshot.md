## tokenizes: tokens

```
try[0,3] {[4,5] }[5,6] catch[7,12] ([13,14] {[14,15] name[15,22] }[22,23] )[23,24] {[25,26] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: TryStatement[0,27]
    block: BlockStatement[4,6]
    handler: CatchClause[7,27]
      param: ObjectPattern[14,23]
        properties: Property[15,22] shorthand kind="init"
          key: Identifier[15,22] name="message"
          value: Identifier[15,22] name="message"
      body: BlockStatement[25,27]
```

## prints {"mode":"beautify"}: code

```
try {} catch ({ message }) {}
```

## prints {"mode":"minify"}: code

```
try{}catch({message}){}
```

## prints {"mode":"copy"}: code

```
try {} catch ({message}) {}
```
