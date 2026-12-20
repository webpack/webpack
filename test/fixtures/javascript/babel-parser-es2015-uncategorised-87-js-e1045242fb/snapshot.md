## tokenizes: tokens

```
function[0,8] name[9,16] ([17,18] )[18,19] {[20,21] }[21,22] class[23,28] name[29,36] {[36,37] }[37,38] export[39,45] {[46,47] name[48,55] ,[55,56] name[57,64] }[65,66] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body[0]: FunctionDeclaration[0,22]
    id: Identifier[9,16] name="encrypt"
    body: BlockStatement[20,22]
  body[1]: ClassDeclaration[23,38]
    id: Identifier[29,36] name="decrypt"
    body: ClassBody[36,38]
  body[2]: ExportNamedDeclaration[39,66]
    specifiers[0]: ExportSpecifier[48,55]
      local: Identifier[48,55] name="encrypt"
      exported: Identifier[48,55] name="encrypt"
    specifiers[1]: ExportSpecifier[57,64]
      local: Identifier[57,64] name="decrypt"
      exported: Identifier[57,64] name="decrypt"
```

## prints {"mode":"beautify"}: code

```
function encrypt() {}
class decrypt {}
export { encrypt, decrypt };
```

## prints {"mode":"minify"}: code

```
function encrypt(){}class decrypt{}export{encrypt,decrypt};
```

## prints {"mode":"copy"}: code

```
function encrypt () {}
class decrypt{}
export { encrypt, decrypt }

```
