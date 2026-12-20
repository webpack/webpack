## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[20,21] }[21,22] export[23,29] class[30,35] name[36,37] {[38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: ExportNamedDeclaration[0,22]
    declaration: FunctionDeclaration[7,22]
      id: Identifier[16,17] name="f"
      body: BlockStatement[20,22]
  body[1]: ExportNamedDeclaration[23,40]
    declaration: ClassDeclaration[30,40]
      id: Identifier[36,37] name="C"
      body: ClassBody[38,40]
```

## prints {"mode":"beautify"}: code

```
export function f() {}
export class C {}
```

## prints {"mode":"minify"}: code

```
export function f(){}export class C{}
```

## prints {"mode":"copy"}: code

```
export function f() {} export class C {}
```
