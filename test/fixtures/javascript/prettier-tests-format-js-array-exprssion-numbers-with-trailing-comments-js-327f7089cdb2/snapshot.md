## tokenizes: tokens

```
function[0,8] name[9,27] ([27,28] name[28,32] )[32,33] {[34,35] return[38,44] [[45,46] num[51,55] ,[55,56] comment[57,93|59,93|57,59]// num[98,102] ,[102,103] comment[104,162|106,162|104,106]// num[167,171] ,[171,172] comment[173,221|175,221|173,175]// num[226,230] ,[230,231] comment[232,281|234,281|232,234]// num[286,290] ,[290,291] num[296,300] ,[300,301] num[306,310] ,[310,311] comment[312,346|314,346|312,314]// ][349,350] .[350,351] name[351,359] ([359,360] name[360,364] )[364,365] ;[365,366] }[367,368] end=369
```

## parses: tree

```
Program[0,369] sourceType="module"
  body: FunctionDeclaration[0,368]
    id: Identifier[9,27] name="isUnusedDiagnostic"
    params: Identifier[28,32] name="code"
    body: BlockStatement[34,368]
      body: ReturnStatement[38,366]
        argument: CallExpression[45,365]
          callee: MemberExpression[45,359]
            object: ArrayExpression[45,350]
              elements[0]: Literal[51,55] value=6133 raw="6133"
              elements[1]: Literal[98,102] value=6138 raw="6138"
              elements[2]: Literal[167,171] value=6192 raw="6192"
              elements[3]: Literal[226,230] value=6196 raw="6196"
              elements[4]: Literal[286,290] value=6198 raw="6198"
              elements[5]: Literal[296,300] value=6199 raw="6199"
              elements[6]: Literal[306,310] value=6205 raw="6205"
            property: Identifier[351,359] name="includes"
          arguments: Identifier[360,364] name="code"
```

## prints {"mode":"beautify"}: code

```
function isUnusedDiagnostic(code) {
  return [6133, 6138, 6192, 6196, 6198, 6199, 6205].includes(code);
}
```

## prints {"mode":"minify"}: code

```
function isUnusedDiagnostic(code){return[6133,6138,6192,6196,6198,6199,6205].includes(code)}
```

## prints {"mode":"copy"}: code

```
function isUnusedDiagnostic(code) {
  return [
    6133, // '{0}' is declared but never used.
    6138, // Property '{0}' is declared but its value is never read.
    6192, // All imports in import declaration are unused.
    6196, // '{0}' is declared but its value is never read.
    6198,
    6199,
    6205, // All type parameters are unused.
  ].includes(code);
}

```
