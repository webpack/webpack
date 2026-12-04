## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="a" ;[17,18] import[19,25] name[26,27] name[28,32] string[33,36|34,35]="b" ;[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: ImportDeclaration[0,18]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,17] value="a" raw="'a'"
  body[1]: ImportDeclaration[19,37]
    specifiers: ImportDefaultSpecifier[26,27]
      local: Identifier[26,27] name="a"
    source: Literal[33,36] value="b" raw="'b'"
```

## parses: errors

```
warning[26,27]:var-redeclaration
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'a' has already been declared (1:26)
```
