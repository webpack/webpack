## tokenizes: tokens

```
class[0,5] name[6,16] {[17,18] name[24,27] ([27,28] )[28,29] {[30,31] name[38,41] ([41,42] string[42,47|43,46]="cde" )[47,48] ;[48,49] }[55,56] name[63,69] name[70,73] ([73,74] )[74,75] {[76,77] name[84,87] ([87,88] string[88,93|89,92]="fgh" )[93,94] ;[94,95] name[102,105] ([105,106] )[106,107] ;[107,108] }[114,115] }[120,121] end=121
```

## parses: tree

```
Program[0,121] sourceType="module"
  body: ClassDeclaration[0,121]
    id: Identifier[6,16] name="memberExpr"
    body: ClassBody[17,121]
      body[0]: MethodDefinition[24,56] kind="method"
        key: Identifier[24,27] name="cde"
        value: FunctionExpression[27,56]
          body: BlockStatement[30,56]
            body: ExpressionStatement[38,49]
              expression: CallExpression[38,48]
                callee: Identifier[38,41] name="abc"
                arguments: Literal[42,47] value="cde" raw="\"cde\""
      body[1]: MethodDefinition[63,115] static kind="method"
        key: Identifier[70,73] name="fgh"
        value: FunctionExpression[73,115]
          body: BlockStatement[76,115]
            body[0]: ExpressionStatement[84,95]
              expression: CallExpression[84,94]
                callee: Identifier[84,87] name="abc"
                arguments: Literal[88,93] value="fgh" raw="\"fgh\""
            body[1]: ExpressionStatement[102,108]
              expression: CallExpression[102,107]
                callee: Identifier[102,105] name="fgh"
```

## prints {"mode":"beautify"}: code

```
class memberExpr {
  cde() {
    abc("cde");
  }
  static fgh() {
    abc("fgh");
    fgh();
  }
}
```

## prints {"mode":"minify"}: code

```
class memberExpr{cde(){abc("cde")}static fgh(){abc("fgh");fgh()}}
```

## prints {"mode":"copy"}: code

```
class memberExpr {
					cde() {
						abc("cde");
					}

					static fgh() {
						abc("fgh");
						fgh();
					}
				}
```
