## tokenizes: tokens

```
name[7,15] .[15,16] name[16,22] ([22,23] string[23,38|24,37]="parseExprAtom" ,[38,39] function[40,48] ([49,50] name[50,60] )[60,61] {[62,63] return[72,78] function[79,87] ([88,89] )[89,90] {[91,92] function[103,111] name[112,125] ([125,126] name[126,148] )[148,149] {[150,151] if[164,166] ([167,168] this[168,172] .[172,173] name[173,177] ==/!=/===/!==[178,181] name[182,184] .[184,185] name[185,192] )[192,193] {[194,195] return[210,216] name[217,235] .[235,236] name[236,240] ([240,241] this[241,245] )[245,246] ;[246,247] }[260,261] return[274,280] name[281,282] ([282,283] name[283,305] )[305,306] ;[306,307] }[318,319] }[328,329] ([329,330] )[330,331] ;[331,332] }[339,340] )[340,341] ;[341,342] export[349,355] {[356,357] name[358,359] }[360,361] end=366
```

## parses: tree

```
Program[0,366] sourceType="module"
  body[0]: ExpressionStatement[7,342]
    expression: CallExpression[7,341]
      callee: MemberExpression[7,22]
        object: Identifier[7,15] name="instance"
        property: Identifier[16,22] name="extend"
      arguments[0]: Literal[23,38] value="parseExprAtom" raw="'parseExprAtom'"
      arguments[1]: FunctionExpression[40,340]
        params: Identifier[50,60] name="nextMethod"
        body: BlockStatement[62,340]
          body: ReturnStatement[72,332]
            argument: CallExpression[79,331]
              callee: FunctionExpression[79,329]
                body: BlockStatement[91,329]
                  body: FunctionDeclaration[103,319]
                    id: Identifier[112,125] name="parseExprAtom"
                    params: Identifier[126,148] name="refDestructuringErrors"
                    body: BlockStatement[150,319]
                      body[0]: IfStatement[164,261]
                        test: BinaryExpression[168,192] operator="==="
                          left: MemberExpression[168,177]
                            object: ThisExpression[168,172]
                            property: Identifier[173,177] name="type"
                          right: MemberExpression[182,192]
                            object: Identifier[182,184] name="tt"
                            property: Identifier[185,192] name="_import"
                        consequent: BlockStatement[194,261]
                          body: ReturnStatement[210,247]
                            argument: CallExpression[217,246]
                              callee: MemberExpression[217,240]
                                object: Identifier[217,235] name="parseDynamicImport"
                                property: Identifier[236,240] name="call"
                              arguments: ThisExpression[241,245]
                      body[1]: ReturnStatement[274,307]
                        argument: CallExpression[281,306]
                          callee: Identifier[281,282] name="c"
                          arguments: Identifier[283,305] name="refDestructuringErrors"
  body[1]: ExportNamedDeclaration[349,361]
    specifiers: ExportSpecifier[358,359]
      local: Identifier[358,359] name="a"
      exported: Identifier[358,359] name="a"
```

## parses: errors

```
warning[358,359]:module-export-undefined
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Export 'a' is not defined (12:15)
```
