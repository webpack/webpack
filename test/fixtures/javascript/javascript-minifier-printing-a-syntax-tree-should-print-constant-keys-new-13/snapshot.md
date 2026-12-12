## tokenizes: tokens

```
export[0,6] class[7,12] name[13,14] {[14,15] privateId[15,17|16,17]="a" ([17,18] )[18,19] {[19,20] }[20,21] name[21,22] ([22,23] name[23,24] )[24,25] {[25,26] return[26,32] privateId[33,35|34,35]="a" in[36,38] name[39,40] }[40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExportNamedDeclaration[0,42]
    declaration: ClassDeclaration[7,42]
      id: Identifier[13,14] name="C"
      body: ClassBody[14,42]
        body[0]: MethodDefinition[15,21] kind="method"
          key: PrivateIdentifier[15,17] name="a"
          value: FunctionExpression[17,21]
            body: BlockStatement[19,21]
        body[1]: MethodDefinition[21,41] kind="method"
          key: Identifier[21,22] name="m"
          value: FunctionExpression[22,41]
            params: Identifier[23,24] name="o"
            body: BlockStatement[25,41]
              body: ReturnStatement[26,40]
                argument: BinaryExpression[33,40] operator="in"
                  left: PrivateIdentifier[33,35] name="a"
                  right: Identifier[39,40] name="o"
```

## prints {"mode":"beautify"}: code

```
export class C {
  #a() {}
  m(o) {
    return #a in o;
  }
}
```

## prints {"mode":"minify"}: code

```
export class C{#a(){}m(o){return#a in o}}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export class C{#a(){}m(a){return#a in a}}
```

## prints {"mode":"copy"}: code

```
export class C{#a(){}m(o){return #a in o}}
```
