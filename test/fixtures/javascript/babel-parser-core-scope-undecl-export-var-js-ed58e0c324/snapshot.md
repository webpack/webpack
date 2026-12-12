## tokenizes: tokens

```
{[0,1] var[4,7] name[8,15] }[16,17] export[18,24] {[25,26] name[27,34] }[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: BlockStatement[0,17]
    body: VariableDeclaration[4,15] kind="var"
      declarations: VariableDeclarator[8,15]
        id: Identifier[8,15] name="encrypt"
  body[1]: ExportNamedDeclaration[18,36]
    specifiers: ExportSpecifier[27,34]
      local: Identifier[27,34] name="encrypt"
      exported: Identifier[27,34] name="encrypt"
```

## prints {"mode":"beautify"}: code

```
{
  var encrypt;
}
export { encrypt };
```

## prints {"mode":"minify"}: code

```
{var encrypt}export{encrypt};
```

## prints {"mode":"copy"}: code

```
{
  var encrypt
}
export { encrypt }

```
