## tokenizes: tokens

```
name[0,7] ([7,8] comment[8,21|10,19|8,10]/* )[21,22] new[23,26] name[27,34] ([34,35] comment[35,48|37,46|35,37]/* )[48,49] name[50,56] ([56,57] comment[57,70|59,68|57,59]/* )[70,71] new[72,75] name[76,82] ([82,83] comment[83,96|85,94|83,85]/* )[96,97] name[98,100] ([100,101] comment[101,114|103,112|101,103]/* )[114,115] new[116,119] name[120,122] ([122,123] comment[123,136|125,134|123,125]/* )[136,137] end=138
```

## parses: tree

```
Program[0,138] sourceType="module"
  body[0]: ExpressionStatement[0,22]
    expression: CallExpression[0,22]
      callee: Identifier[0,7] name="require"
  body[1]: ExpressionStatement[23,49]
    expression: NewExpression[23,49]
      callee: Identifier[27,34] name="require"
  body[2]: ExpressionStatement[50,71]
    expression: CallExpression[50,71]
      callee: Identifier[50,56] name="define"
  body[3]: ExpressionStatement[72,97]
    expression: NewExpression[72,97]
      callee: Identifier[76,82] name="define"
  body[4]: ExpressionStatement[98,115]
    expression: CallExpression[98,115]
      callee: Identifier[98,100] name="it"
  body[5]: ExpressionStatement[116,137]
    expression: NewExpression[116,137]
      callee: Identifier[120,122] name="it"
```

## prints {"mode":"beautify"}: code

```
require();
new require();
define();
new define();
it();
new it();
```

## prints {"mode":"minify"}: code

```
require();new require;define();new define;it();new it;
```

## prints {"mode":"copy"}: code

```
require(/* comment */)
new require(/* comment */)
define(/* comment */)
new define(/* comment */)
it(/* comment */)
new it(/* comment */)

```
