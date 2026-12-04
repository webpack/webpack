## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] )[12,13] {[14,15] try[16,19] {[20,21] }[21,22] catch[23,28] ([29,30] name[30,35] )[35,36] {[37,38] }[38,39] }[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,41] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,41]
      body: TryStatement[16,39]
        block: BlockStatement[20,22]
        handler: CatchClause[23,39]
          param: Identifier[30,35] name="yield"
          body: BlockStatement[37,39]
```

## parses: errors

```
warning[30,35]:yield-binding-identifier warning[30,35]:unexpected-reserved-word warning[30,35]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'yield' as identifier inside a generator (1:30)
```
