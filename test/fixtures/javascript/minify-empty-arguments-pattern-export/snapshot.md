## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[19,20] var[21,24] [[25,26] ][26,27] =[28,29] name[30,39] }[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExportNamedDeclaration[0,41]
    declaration: FunctionDeclaration[7,41]
      id: Identifier[16,17] name="f"
      body: BlockStatement[19,41]
        body: VariableDeclaration[21,39] kind="var"
          declarations: VariableDeclarator[25,39]
            id: ArrayPattern[25,27]
            init: Identifier[30,39] name="arguments"
```

## prints {"mode":"beautify"}: code

```
export function f() {
  var [] = arguments;
}
```

## prints {"mode":"minify"}: code

```
export function f(){var[]=arguments}
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export function f(){var[]=arguments}
```

## prints {"mode":"copy"}: code

```
export function f(){ var [] = arguments }

```
