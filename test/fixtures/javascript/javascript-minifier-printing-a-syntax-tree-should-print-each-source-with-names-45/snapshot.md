## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] comment[15,23|17,21|15,17]/* }[24,25] name[26,27] =[28,29] {[30,31] comment[32,40|34,38|32,34]/* }[41,42] ;[42,43] switch[44,50] ([51,52] name[52,53] )[53,54] {[55,56] comment[57,65|59,63|57,59]/* }[66,67] if[68,70] ([71,72] name[72,73] )[73,74] {[75,76] comment[77,85|79,83|77,79]/* }[86,87] class[88,93] name[94,95] {[96,97] comment[98,106|100,104|98,100]/* }[107,108] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body[0]: FunctionDeclaration[0,25]
    id: Identifier[9,10] name="e"
    body: BlockStatement[13,25]
  body[1]: ExpressionStatement[26,43]
    expression: AssignmentExpression[26,42] operator="="
      left: Identifier[26,27] name="x"
      right: ObjectExpression[30,42]
  body[2]: SwitchStatement[44,67]
    discriminant: Identifier[52,53] name="a"
  body[3]: IfStatement[68,87]
    test: Identifier[72,73] name="a"
    consequent: BlockStatement[75,87]
  body[4]: ClassDeclaration[88,108]
    id: Identifier[94,95] name="K"
    body: ClassBody[96,108]
```

## prints {"mode":"beautify"}: code

```
function e() {}
x = {};
switch (a) {}
if (a) {}
class K {}
```

## prints {"mode":"minify"}: code

```
function e(){}x={};switch(a){}if(a){}class K{}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
function e(){/*! a */}x={/*! b */};switch(a){/*! c */}if(a){/*! d */}class K{/*! e */}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
function e(){/*! a */}x={/*! b */};switch(a){/*! c */}if(a){/*! d */}class K{/*! e */}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
function e(){/*! a */}x={/*! b */};switch(a){/*! c */}if(a){/*! d */}class K{/*! e */}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
function e(){/*! a */}x={/*! b */}
switch(a){/*! c */}if(a){/*! d */}class K{/*! e */}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
function e(){/*! a */}x={/*! b */};switch(a){/*! c */}if(a){/*! d */}class K{/*! e */}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
function e(){/*! a */}x={/*! b */};switch(a){/*! c */}if(a){/*! d */}class K{/*! e */}
```

## prints {"mode":"copy"}: code

```
function e() { /*! a */ } x = { /*! b */ }; switch (a) { /*! c */ } if (a) { /*! d */ } class K { /*! e */ }
```
