## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] catch[8,13] ([14,15] name[15,18] )[18,19] {[20,21] function[24,32] name[33,36] ([36,37] )[37,38] {[39,40] }[40,41] }[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: TryStatement[0,43]
    block: BlockStatement[4,7]
    handler: CatchClause[8,43]
      param: Identifier[15,18] name="foo"
      body: BlockStatement[20,43]
        body: FunctionDeclaration[24,41]
          id: Identifier[33,36] name="foo"
          body: BlockStatement[39,41]
```

## parses: errors

```
warning[33,36]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (3:11)
```
