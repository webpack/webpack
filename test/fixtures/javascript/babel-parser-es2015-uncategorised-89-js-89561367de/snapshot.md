## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] )[17,18] {[19,20] }[20,21] class[22,27] name[28,35] {[36,37] }[37,38] export[39,45] {[46,47] name[48,55] ,[55,56] name[57,64] name[65,67] name[68,71] }[72,73] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body[0]: FunctionDeclaration[0,21]
    id: Identifier[9,16] name="encrypt"
    body: BlockStatement[19,21]
  body[1]: ClassDeclaration[22,38]
    id: Identifier[28,35] name="decrypt"
    body: ClassBody[36,38]
  body[2]: ExportNamedDeclaration[39,73]
    specifiers[0]: ExportSpecifier[48,55]
      local: Identifier[48,55] name="encrypt"
      exported: Identifier[48,55] name="encrypt"
    specifiers[1]: ExportSpecifier[57,71]
      local: Identifier[57,64] name="decrypt"
      exported: Identifier[68,71] name="dec"
```

## prints {"mode":"beautify"}: code

```
function encrypt() {}
class decrypt {}
export { encrypt, decrypt as dec };
```

## prints {"mode":"minify"}: code

```
function encrypt(){}class decrypt{}export{encrypt,decrypt as dec};
```

## prints {"mode":"copy"}: code

```
function encrypt() {}
class decrypt {}
export { encrypt, decrypt as dec }

```
