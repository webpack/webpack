## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] )[23,24] {[25,26] return[28,34] !/~[35,36] ([36,37] name[37,42] ==/!=/===/!==[43,45] string[46,53|47,52]="first" ||[54,56] name[57,62] ==/!=/===/!==[63,65] string[66,74|67,73]="second" )[74,75] ;[75,76] }[77,78] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body: FunctionDeclaration[0,78]
    id: Identifier[9,17] name="excluded"
    params: Identifier[18,23] name="value"
    body: BlockStatement[25,78]
      body: ReturnStatement[28,76]
        argument: UnaryExpression[35,75] prefix operator="!"
          argument: LogicalExpression[37,74] operator="||"
            left: BinaryExpression[37,53] operator="=="
              left: Identifier[37,42] name="value"
              right: Literal[46,53] value="first" raw="\"first\""
            right: BinaryExpression[57,74] operator="=="
              left: Identifier[57,62] name="value"
              right: Literal[66,74] value="second" raw="\"second\""
```

## prints {"mode":"beautify"}: code

```
function excluded(value) {
  return !(value == "first" || value == "second");
}
```

## prints {"mode":"minify"}: code

```
function excluded(value){return!(value=="first"||value=="second")}
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false}: code

```
function excluded(value){return value!="first"&&value!="second"}
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
function excluded(value){return value!="first"&&value!="second"}
```

## prints {"mode":"copy"}: code

```
function excluded(value) {
 return !(value == "first" || value == "second");
}

```
