## tokenizes: tokens

```
([7,8] {[8,9] comment[18,42|20,42|18,20]// import[51,57] ([57,58] name[58,62] )[62,63] {[64,65] }[65,66] }[73,74] )[74,75] ;[75,76] {[83,84] comment[93,116|95,116|93,95]// import[125,131] ([131,132] name[132,135] )[135,136] ;[136,137] }[144,145] name[152,153] .[153,154] comment[161,185|163,185|161,163]// import[192,198] ([198,199] name[199,203] )[203,204] ;[204,205] name[212,213] .[213,214] name[221,222] ([222,223] )[223,224] comment[231,254|233,254|231,233]// import[261,267] ([267,268] name[268,271] )[271,272] ;[272,273] const[281,286] name[287,295] =[296,297] {[298,299] import[308,314] :[314,315] ([316,317] )[317,318] =>[318,320] import[321,327] ([327,328] name[328,336] )[336,337] }[344,345] end=350
```

## parses: tree

```
Program[0,350] sourceType="module"
  body[0]: ExpressionStatement[7,76]
    expression: ObjectExpression[8,74]
      properties: Property[51,66] method kind="init"
        key: Identifier[51,57] name="import"
        value: FunctionExpression[57,66]
          params: Identifier[58,62] name="not1"
          body: BlockStatement[64,66]
  body[1]: BlockStatement[83,145]
    body: ExpressionStatement[125,137]
      expression: ImportExpression[125,136]
        source: Identifier[132,135] name="is1"
  body[2]: ExpressionStatement[152,205]
    expression: CallExpression[152,204]
      callee: MemberExpression[152,198]
        object: Identifier[152,153] name="a"
        property: Identifier[192,198] name="import"
      arguments: Identifier[199,203] name="not2"
  body[3]: ExpressionStatement[212,224]
    expression: CallExpression[212,224]
      callee: MemberExpression[212,222]
        object: Identifier[212,213] name="a"
        property: Identifier[221,222] name="b"
  body[4]: ExpressionStatement[261,273]
    expression: ImportExpression[261,272]
      source: Identifier[268,271] name="is2"
  body[5]: VariableDeclaration[281,345] kind="const"
    declarations: VariableDeclarator[287,345]
      id: Identifier[287,295] name="myObject"
      init: ObjectExpression[298,345]
        properties: Property[308,337] kind="init"
          key: Identifier[308,314] name="import"
          value: ArrowFunctionExpression[316,337] expression
            body: ImportExpression[321,337]
              source: Identifier[328,336] name="some_url"
```

## prints {"mode":"beautify"}: code

```
(
  {
    import(not1) {}
  }
);
{
  import(is1);
}
a.import(not2);
a.b();
import(is2);

const myObject = {
  import: () => import(some_url),
};
```

## prints {"mode":"minify"}: code

```
({import(not1){}});{import(is1)}a.import(not2);a.b();import(is2);const myObject={import:()=>import(some_url)};
```

## prints {"mode":"copy"}: code

```

      ({
        // not a dynamic import!
        import(not1) {}
      });
      {
        // is a dynamic import!
        import(is1);
      }
      a.
      // not a dynamic import!
      import(not2);
      a.
      b()
      // is a dynamic import!
      import(is2);

      const myObject = {
        import: ()=> import(some_url)
      }
    
```
