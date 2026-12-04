## tokenizes: tokens

```
comment[7,17|9,17|7,9]// const[24,29] {[30,31] name[32,33] }[34,35] =[36,37] name[38,43] import[44,50] ([50,51] string[51,54|52,53]="a" )[54,55] ;[55,56] const[63,68] {[69,70] name[71,72] }[73,74] =[75,76] name[77,82] import[83,89] .[89,90] name[90,96] ([96,97] string[97,100|98,99]="b" )[100,101] ;[101,102] comment[109,118|111,118|109,111]// import[125,131] name[132,133] name[134,138] string[139,142|140,141]="b" ;[142,143] import[150,156] {[157,158] name[159,160] }[161,162] name[163,167] string[168,171|169,170]="c" ;[171,172] import[179,185] name[186,192] name[193,194] name[195,199] string[200,203|201,202]="z" ;[203,204] comment[211,218|213,218|211,213]// import[225,231] .[231,232] name[232,236] .[236,237] name[237,240] end=245
```

## parses: tree

```
Program[0,245] sourceType="module"
  body[0]: VariableDeclaration[24,56] kind="const"
    declarations: VariableDeclarator[30,55]
      id: ObjectPattern[30,35]
        properties: Property[32,33] shorthand kind="init"
          key: Identifier[32,33] name="a"
          value: Identifier[32,33] name="a"
      init: AwaitExpression[38,55]
        argument: ImportExpression[44,55]
          source: Literal[51,54] value="a" raw="'a'"
  body[1]: VariableDeclaration[63,102] kind="const"
    declarations: VariableDeclarator[69,101]
      id: ObjectPattern[69,74]
        properties: Property[71,72] shorthand kind="init"
          key: Identifier[71,72] name="b"
          value: Identifier[71,72] name="b"
      init: AwaitExpression[77,101]
        argument: ImportExpression[83,101] phase="source"
          source: Literal[97,100] value="b" raw="'b'"
  body[2]: ImportDeclaration[125,143]
    specifiers: ImportDefaultSpecifier[132,133]
      local: Identifier[132,133] name="b"
    source: Literal[139,142] value="b" raw="'b'"
  body[3]: ImportDeclaration[150,172]
    specifiers: ImportSpecifier[159,160]
      imported: Identifier[159,160] name="c"
      local: Identifier[159,160] name="c"
    source: Literal[168,171] value="c" raw="'c'"
  body[4]: ImportDeclaration[179,204] phase="source"
    specifiers: ImportDefaultSpecifier[193,194]
      local: Identifier[193,194] name="z"
    source: Literal[200,203] value="z" raw="'z'"
  body[5]: ExpressionStatement[225,240]
    expression: MemberExpression[225,240]
      object: MetaProperty[225,236]
        meta: Identifier[225,231] name="import"
        property: Identifier[232,236] name="meta"
      property: Identifier[237,240] name="url"
```

## parses: errors

```
warning[132,133]:var-redeclaration
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'b' has already been declared (6:13)
```
