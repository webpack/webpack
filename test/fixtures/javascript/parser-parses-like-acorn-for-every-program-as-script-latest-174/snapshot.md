## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="a" ;[17,18] var[19,22] name[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body[0]: ImportDeclaration[0,18]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,17] value="a" raw="'a'"
  body[1]: VariableDeclaration[19,25] kind="var"
    declarations: VariableDeclarator[23,24]
      id: Identifier[23,24] name="a"
```

## parses: errors

```
warning[23,24]:var-redeclaration
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'a' has already been declared (1:23)
```
