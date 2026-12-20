## tokenizes: tokens

```
comment[0,17|2,17|0,2]// comment[18,47|20,47|18,20]// comment[48,69|50,69|48,50]// comment[70,72|72,72|70,72]// comment[73,89|75,89|73,75]// comment[91,154|93,152|91,93]/* comment[155,222|157,220|155,157]/* comment[224,340|226,338|224,226]/* comment[341,351|343,351|341,343]// comment[353,363|355,363|353,355]// end=364
```

## parses: tree

```
Program[0,364] sourceType="module"
```

## prints {"mode":"copy"}: code

```
// This file only
// has comments. This comment
// should still exist
//
// when printed.

/**
 * @typedef {DataDrivenMapping|ConstantMapping} Mapping
 */
/**
 * @typedef {Object.<String, Mapping>} ConfigurationMapping
 */

/**
 * @typedef {Function} D3Scale - a D3 scale
 * @property {Function} ticks
 * @property {Function} tickFormat
 */
// comment

// comment

```
