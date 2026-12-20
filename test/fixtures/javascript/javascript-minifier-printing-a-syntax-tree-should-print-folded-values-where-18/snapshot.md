## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[20,21] if[22,24] ([25,26] !/~[26,27] !/~[27,28] ([28,29] string[29,32|30,31]="a" in[33,35] name[36,37] )[37,38] )[38,39] name[40,41] ([41,42] )[42,43] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: ExportNamedDeclaration[0,45]
    declaration: FunctionDeclaration[7,45]
      id: Identifier[16,17] name="f"
      params: Identifier[18,19] name="o"
      body: BlockStatement[20,45]
        body: IfStatement[22,43]
          test: UnaryExpression[26,38] prefix operator="!"
            argument: UnaryExpression[27,38] prefix operator="!"
              argument: BinaryExpression[29,37] operator="in"
                left: Literal[29,32] value="a" raw="\"a\""
                right: Identifier[36,37] name="o"
          consequent: ExpressionStatement[40,43]
            expression: CallExpression[40,43]
              callee: Identifier[40,41] name="g"
```

## prints {"mode":"beautify"}: code

```
export function f(o) {
  if (!!("a" in o)) g();
}
```

## prints {"mode":"minify"}: code

```
export function f(o){if(!!("a"in o))g()}
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export function f(o){"a"in o&&g()}
```

## prints {"mode":"copy"}: code

```
export function f(o){ if (!!("a" in o)) g() }
```
