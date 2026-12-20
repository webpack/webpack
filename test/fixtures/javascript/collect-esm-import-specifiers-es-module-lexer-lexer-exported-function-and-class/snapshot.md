## tokenizes: tokens

```
export[7,13] function[14,22] name[23,26] ([27,28] )[28,29] {[30,31] }[39,40] export[47,53] class[54,59] name[60,61] {[61,62] }[70,71] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body[0]: ExportNamedDeclaration[7,40]
    declaration: FunctionDeclaration[14,40]
      id: Identifier[23,26] name="a𓀀"
      body: BlockStatement[30,40]
  body[1]: ExportNamedDeclaration[47,71]
    declaration: ClassDeclaration[54,71]
      id: Identifier[60,61] name="Q"
      body: ClassBody[61,71]
```

## prints {"mode":"beautify"}: code

```
export function a𓀀() {}
export class Q {}
```

## prints {"mode":"minify"}: code

```
export function a𓀀(){}export class Q{}
```

## prints {"mode":"copy"}: code

```

      export function a𓀀 () {

      }
      export class Q{

      }
    
```
