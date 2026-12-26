## tokenizes: tokens

```
export[0,6] function[7,15] name[16,20] ([20,21] name[21,26] ,[26,27] name[28,34] ,[34,35] name[36,40] )[40,41] {[42,43] return[45,51] string[52,60|53,59]="prefix" .[60,61] name[61,67] ([67,68] name[68,73] )[73,74] .[74,75] name[75,81] ([81,82] name[82,88] ,[88,89] name[90,94] ([94,95] )[95,96] )[96,97] ;[97,98] }[99,100] end=101
```

## parses: tree

```
Program[0,101] sourceType="module"
  body: ExportNamedDeclaration[0,100]
    declaration: FunctionDeclaration[7,100]
      id: Identifier[16,20] name="join"
      params[0]: Identifier[21,26] name="first"
      params[1]: Identifier[28,34] name="second"
      params[2]: Identifier[36,40] name="last"
      body: BlockStatement[42,100]
        body: ReturnStatement[45,98]
          argument: CallExpression[52,97]
            callee: MemberExpression[52,81]
              object: CallExpression[52,74]
                callee: MemberExpression[52,67]
                  object: Literal[52,60] value="prefix" raw="\"prefix\""
                  property: Identifier[61,67] name="concat"
                arguments: Identifier[68,73] name="first"
              property: Identifier[75,81] name="concat"
            arguments[0]: Identifier[82,88] name="second"
            arguments[1]: CallExpression[90,96]
              callee: Identifier[90,94] name="last"
```

## prints {"mode":"beautify"}: code

```
export function join(first, second, last) {
  return "prefix".concat(first).concat(second, last());
}
```

## prints {"mode":"minify"}: code

```
export function join(first,second,last){return"prefix".concat(first).concat(second,last())}
```

## prints {"mode":"minify","module":true,"ecma":2020,"compress":{"ecma":2020},"mangle":true}: code

```
export function join(n,c,o){return`prefix`.concat(n).concat(c,o())}
```

## prints {"mode":"minify","module":true,"ecma":2020,"compress":{"ecma":2020},"mangle":false}: code

```
export function join(first,second,last){return`prefix`.concat(first).concat(second,last())}
```

## prints {"mode":"copy"}: code

```
export function join(first, second, last) {
	return "prefix".concat(first).concat(second, last());
}

```
