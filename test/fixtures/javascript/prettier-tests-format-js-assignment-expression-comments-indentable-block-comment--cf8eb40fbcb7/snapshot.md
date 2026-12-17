## tokenizes: tokens

```
name[0,8] =[9,10] comment[11,32|13,30|11,13]/* name[33,38] ;[38,39] var[41,44] name[45,53] =[54,55] comment[56,77|58,75|56,58]/* name[78,83] ;[83,84] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body[0]: ExpressionStatement[0,39]
    expression: AssignmentExpression[0,38] operator="="
      left: Identifier[0,8] name="fnString"
      right: Identifier[33,38] name="value"
  body[1]: VariableDeclaration[41,84] kind="var"
    declarations: VariableDeclarator[45,83]
      id: Identifier[45,53] name="fnString"
      init: Identifier[78,83] name="value"
```

## prints {"mode":"beautify"}: code

```
fnString = value;

var fnString = value;
```

## prints {"mode":"minify"}: code

```
fnString=value;var fnString=value;
```

## prints {"mode":"copy"}: code

```
fnString = /**
 * multi-line
 */ value;

var fnString = /**
 * multi-line
 */ value;

```
