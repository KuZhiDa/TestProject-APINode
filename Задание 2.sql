WITH top_blocks AS (
    SELECT block_height
    FROM test_txs
    ORDER BY block_height DESC
    LIMIT 10
)
SELECT *
FROM test_txs
WHERE block_height IN (SELECT block_height FROM top_blocks)
ORDER BY block_height DESC;
