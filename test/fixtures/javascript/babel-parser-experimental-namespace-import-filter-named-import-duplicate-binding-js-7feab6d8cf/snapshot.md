## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] ,[10,11] name[12,13] }[14,15] name[16,20] string[21,24|22,23]="x" ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ImportDeclaration[0,25]
    specifiers[0]: ImportSpecifier[9,10]
      imported: Identifier[9,10] name="a"
      local: Identifier[9,10] name="a"
    specifiers[1]: ImportSpecifier[12,13]
      imported: Identifier[12,13] name="a"
      local: Identifier[12,13] name="a"
    source: Literal[21,24] value="x" raw="\"x\""
```

## parses: errors

```
warning[12,13]:var-redeclaration
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'a' has already been declared (1:12)
```
