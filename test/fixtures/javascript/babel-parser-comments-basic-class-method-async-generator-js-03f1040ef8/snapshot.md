## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] comment[10,17|12,15|10,12]/* name[18,23] comment[24,31|26,29|24,26]/* *[32,33] comment[34,41|36,39|34,36]/* name[42,43] comment[44,51|46,49|44,46]/* ([52,53] comment[53,60|55,58|53,55]/* name[61,62] comment[63,70|65,68|63,65]/* ,[70,71] comment[72,79|74,77|72,74]/* )[79,80] comment[81,88|83,86|81,83]/* {[89,90] }[90,91] }[92,93] ([94,95] class[95,100] {[101,102] name[103,108] comment[109,116|111,114|109,111]/* *[117,118] name[118,119] ([120,121] )[121,122] {[123,124] }[124,125] }[126,127] )[127,128] ;[128,129] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body[0]: ClassDeclaration[0,93]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,93]
      body: MethodDefinition[18,91] kind="method"
        key: Identifier[42,43] name="f"
        value: FunctionExpression[52,91] generator async
          params: Identifier[61,62] name="a"
          body: BlockStatement[89,91]
  body[1]: ExpressionStatement[94,129]
    expression: ClassExpression[95,127]
      body: ClassBody[101,127]
        body: MethodDefinition[103,125] kind="method"
          key: Identifier[118,119] name="f"
          value: FunctionExpression[120,125] generator async
            body: BlockStatement[123,125]
```

## prints {"mode":"beautify"}: code

```
class C {
  async* f(a) {}
}
(
  class {
    async* f() {}
  }
);
```

## prints {"mode":"minify"}: code

```
class C{async*f(a){}}(class{async*f(){}});
```

## prints {"mode":"copy"}: code

```
class C { /* 1 */ async /* 2 */ * /* 3 */ f /* 4 */ (/* 5 */ a /* 6 */, /* 7 */) /* 8 */ {} }
(class { async /* 1 */ *f () {} });

```
